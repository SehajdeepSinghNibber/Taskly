"use client";

import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  Circle,
  Clock3,
  LogOut,
  PencilLine,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { TaskEditorDialog } from "@/components/dashboard/task-editor-dialog";
import { Brand } from "@/components/landing/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { getApiError } from "@/lib/api";
import { useAuthStore } from "@/stores/authStore";
import { useTaskStore } from "@/stores/taskStore";
import type { Task, TaskValues } from "@/types";

type Filter = "all" | "recent";

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Added recently";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(date);
}

function isRecent(value: string) {
  const date = new Date(value).getTime();
  return Number.isFinite(date) && Date.now() - date <= 7 * 24 * 60 * 60 * 1000;
}

function TaskCard({
  task,
  onEdit,
  onDelete,
}: {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <article className="task-card">
      <span className="task-card-marker" aria-hidden="true">
        <Circle size={15} />
      </span>
      <div className="task-card-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <span className="task-date">
          <CalendarDays size={13} /> Added {formatDate(task.createdAt)}
        </span>
      </div>
      <div className="task-card-actions">
        <button
          className="icon-button"
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${task.title}`}
          title="Edit task"
        >
          <PencilLine size={16} />
        </button>
        <button
          className="icon-button icon-button-danger"
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${task.title}`}
          title="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}

function DeleteTaskDialog({
  task,
  onOpenChange,
  onConfirm,
  busy,
}: {
  task: Task | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  busy: boolean;
}) {
  return (
    <Dialog.Root
      open={Boolean(task)}
      onOpenChange={(open) => {
        if (!open) onOpenChange(false);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="confirm-dialog">
          <Dialog.Close
            className="icon-button confirm-close"
            aria-label="Close delete confirmation"
          >
            <X size={18} />
          </Dialog.Close>
          <span className="confirm-icon">
            <Trash2 size={19} />
          </span>
          <span className="section-index">CLEAR IT FROM YOUR LIST</span>
          <Dialog.Title>Delete this task?</Dialog.Title>
          <Dialog.Description>
            <strong>{task?.title}</strong> will be removed from your list. This
            can’t be undone.
          </Dialog.Description>
          <div className="dialog-actions">
            <Dialog.Close className="button button-soft" type="button">
              Keep task
            </Dialog.Close>
            <button
              className="button button-danger"
              type="button"
              onClick={onConfirm}
              disabled={busy}
            >
              {busy ? "Deleting…" : "Delete task"}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function DashboardApp() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  } = useTaskStore();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [greeting, setGreeting] = useState("Good evening");

  useEffect(() => {
    void fetchTasks().catch(() =>
      toast.error("Could not load your tasks. Try again."),
    );
  }, [fetchTasks]);

  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(
      hour < 12
        ? "Good morning"
        : hour < 17
          ? "Good afternoon"
          : "Good evening",
    );
  }, []);

  const visibleTasks = useMemo(
    () =>
      tasks
        .filter((task) => {
          const matchesQuery = `${task.title} ${task.description}`
            .toLowerCase()
            .includes(query.toLowerCase());
          return matchesQuery && (filter === "all" || isRecent(task.createdAt));
        })
        .sort(
          (first, second) =>
            new Date(second.createdAt).getTime() -
            new Date(first.createdAt).getTime(),
        ),
    [tasks, query, filter],
  );

  const recentCount = tasks.filter((task) => isRecent(task.createdAt)).length;
  const describedCount = tasks.filter((task) =>
    task.description?.trim(),
  ).length;

  const openCreate = () => {
    setEditingTask(null);
    setEditorOpen(true);
  };
  const openEdit = (task: Task) => {
    setEditingTask(task);
    setEditorOpen(true);
  };

  const saveTask = async (values: TaskValues) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, values);
        toast.success("Task updated");
      } else {
        await createTask(values);
        toast.success("Task added to your list");
      }
      setEditorOpen(false);
      setEditingTask(null);
    } catch (saveError) {
      toast.error(getApiError(saveError, "Could not save this task"));
      throw saveError;
    }
  };

  const confirmDelete = async () => {
    if (!deletingTask) return;
    setDeleteBusy(true);
    try {
      await deleteTask(deletingTask._id);
      toast.success("Task deleted");
      setDeletingTask(null);
    } catch (deleteError) {
      toast.error(getApiError(deleteError, "Could not delete this task"));
    } finally {
      setDeleteBusy(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      router.replace("/");
    } catch {
      toast.error("Could not log out. Try again.");
      setLoggingOut(false);
    }
  };

  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Brand />
        <div className="workspace-switcher">
          <span className="workspace-avatar">
            {firstName.slice(0, 1).toUpperCase()}
          </span>
          <span className="workspace-name">
            <strong>Personal space</strong>
            <small>Free workspace</small>
          </span>
          <ChevronDown size={15} />
        </div>
        <span className="sidebar-label">YOUR SPACE</span>
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          <Link href="/dashboard" className="dashboard-nav-link nav-active">
            <CheckCheck size={17} /> My tasks <span>{tasks.length}</span>
          </Link>
        </nav>
        <div className="sidebar-note">
          <span className="sidebar-note-icon">
            <Sparkles size={15} />
          </span>
          <p>
            <strong>A small reminder</strong>
            <br />
            You don’t have to do it all at once.
          </p>
        </div>
        <div className="sidebar-bottom">
          <span className="user-avatar">
            {firstName.slice(0, 1).toUpperCase()}
          </span>
          <span className="sidebar-user">
            <strong>{user?.name}</strong>
            <small>{user?.email}</small>
          </span>
          <button
            className="icon-button logout-icon"
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            aria-label="Log out"
            title="Log out"
          >
            <LogOut size={17} />
          </button>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="mobile-brand-row">
            <Brand />
            <ThemeToggle />
          </div>
          <div className="topbar-context">
            <span className="topbar-context-mark">
              <Check size={12} />
            </span>{" "}
            Your personal space
          </div>
          <div className="topbar-actions">
            <ThemeToggle />
            <button
              className="topbar-logout"
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              <LogOut size={15} /> {loggingOut ? "Leaving…" : "Log out"}
            </button>
          </div>
        </header>
        <div className="dashboard-content">
          <section className="dashboard-heading">
            <div>
              <span className="section-index">YOUR DAY, IN VIEW</span>
              <h1>
                {greeting}, {firstName}.
              </h1>
              <p>Here’s what’s on your mind. Take it one thing at a time.</p>
            </div>
            <button
              className="button button-orange add-task-button"
              type="button"
              onClick={openCreate}
            >
              <Plus size={17} /> Add a task
            </button>
          </section>

          <section className="stats-grid" aria-label="Task overview">
            <article className="stat-block stat-primary">
              <span className="stat-label">
                <CheckCheck size={15} /> All tasks
              </span>
              <strong>{tasks.length}</strong>
              <small>
                {tasks.length === 1
                  ? "one thing on your list"
                  : "things on your list"}
              </small>
              <span className="stat-decoration">01</span>
            </article>
            <article className="stat-block">
              <span className="stat-label">
                <Clock3 size={15} /> Added this week
              </span>
              <strong>{recentCount}</strong>
              <small>new in the last 7 days</small>
              <span className="stat-decoration stat-decoration-soft">02</span>
            </article>
            <article className="stat-block">
              <span className="stat-label">
                <CalendarDays size={15} /> With a note
              </span>
              <strong>{describedCount}</strong>
              <small>tasks with extra context</small>
              <span className="stat-decoration stat-decoration-soft">03</span>
            </article>
          </section>

          <section className="task-section">
            <div className="task-section-header">
              <div>
                <h2>Your list</h2>
                <span className="task-count">
                  {tasks.length.toString().padStart(2, "0")}{" "}
                  {tasks.length === 1 ? "task" : "tasks"}
                </span>
              </div>
              <label className="task-search">
                <Search size={16} />
                <input
                  aria-label="Search tasks"
                  type="search"
                  placeholder="Find a task"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <kbd>⌘ K</kbd>
              </label>
            </div>
            <div className="task-filter-row">
              <fieldset className="task-filters">
                <legend className="sr-only">Filter tasks</legend>
                <button
                  type="button"
                  className={filter === "all" ? "filter-active" : ""}
                  aria-pressed={filter === "all"}
                  onClick={() => setFilter("all")}
                >
                  All tasks <span>{tasks.length}</span>
                </button>
                <button
                  type="button"
                  className={filter === "recent" ? "filter-active" : ""}
                  aria-pressed={filter === "recent"}
                  onClick={() => setFilter("recent")}
                >
                  Recently added <span>{recentCount}</span>
                </button>
              </fieldset>
              <span className="list-sort">
                <CalendarDays size={14} /> Newest first
              </span>
            </div>

            {loading ? (
              <ul
                className="task-skeletons"
                aria-busy="true"
                aria-label="Loading tasks"
              >
                {[0, 1, 2].map((item) => (
                  <li className="task-skeleton" key={item}>
                    <span />
                    <div>
                      <i />
                      <i />
                    </div>
                  </li>
                ))}
              </ul>
            ) : error ? (
              <div className="inline-error" role="alert">
                <span>We couldn’t bring your list in.</span>
                <button
                  type="button"
                  onClick={() =>
                    void fetchTasks().catch(() =>
                      toast.error("Still having trouble loading tasks"),
                    )
                  }
                >
                  Try again <ArrowUpRight size={14} />
                </button>
              </div>
            ) : visibleTasks.length ? (
              <ul className="task-list">
                {visibleTasks.map((task) => (
                  <li className="task-list-item" key={task._id}>
                    <TaskCard
                      task={task}
                      onEdit={() => openEdit(task)}
                      onDelete={() => setDeletingTask(task)}
                    />
                  </li>
                ))}
              </ul>
            ) : query || filter === "recent" ? (
              <div className="empty-state compact-empty">
                <span className="empty-mark">
                  <Search size={20} />
                </span>
                <h3>No tasks found</h3>
                <p>Try another search or switch to all tasks.</p>
                <button
                  className="text-button"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                  type="button"
                >
                  Clear filters <ArrowUpRight size={15} />
                </button>
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-mark">
                  <CheckCheck size={22} />
                </span>
                <span className="section-index">A CLEAN SLATE</span>
                <h3>Your list is open.</h3>
                <p>
                  Start with one task. You can add more as the day takes shape.
                </p>
                <button
                  className="button button-orange"
                  type="button"
                  onClick={openCreate}
                >
                  <Plus size={16} /> Add your first task
                </button>
              </div>
            )}
          </section>
          <footer className="dashboard-footer">
            <span>
              <span className="footer-dot" /> Your tasks are saved as you go
            </span>
            <span>Make a little room.</span>
          </footer>
        </div>
      </section>

      <TaskEditorDialog
        open={editorOpen}
        task={editingTask}
        onOpenChange={(open) => {
          setEditorOpen(open);
          if (!open) setEditingTask(null);
        }}
        onSave={saveTask}
      />
      <DeleteTaskDialog
        task={deletingTask}
        onOpenChange={(open) => {
          if (!open) setDeletingTask(null);
        }}
        onConfirm={() => void confirmDelete()}
        busy={deleteBusy}
      />
    </main>
  );
}
