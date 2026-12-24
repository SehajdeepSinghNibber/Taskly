"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { Task, TaskValues } from "@/types";

const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Give your task a title")
    .max(120, "Keep the title under 120 characters"),
  description: z.string().max(500, "Keep the note under 500 characters"),
});

export function TaskEditorDialog({
  open,
  task,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  task: Task | null;
  onOpenChange: (open: boolean) => void;
  onSave: (values: TaskValues) => Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<TaskValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "", description: "" },
  });

  useEffect(() => {
    if (open) {
      reset({ title: task?.title ?? "", description: task?.description ?? "" });
    }
  }, [open, task, reset]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      reset({ title: task?.title ?? "", description: task?.description ?? "" });
    }
    onOpenChange(nextOpen);
  };

  const submit = async (values: TaskValues) => {
    await onSave({
      title: values.title.trim(),
      description: values.description.trim(),
    });
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content
          className="task-dialog"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            setFocus("title");
          }}
        >
          <div className="dialog-heading">
            <div>
              <span className="section-index">
                {task ? "MAKE IT CLEARER" : "GET IT OUT OF YOUR HEAD"}
              </span>
              <Dialog.Title>{task ? "Edit task" : "Add a task"}</Dialog.Title>
              <Dialog.Description>
                {task
                  ? "Adjust the details and save your changes."
                  : "Start with the next thing on your mind."}
              </Dialog.Description>
            </div>
            <Dialog.Close className="icon-button" aria-label="Close task form">
              <X size={18} />
            </Dialog.Close>
          </div>
          <form className="task-form" onSubmit={handleSubmit(submit)}>
            <div className="form-field">
              <label htmlFor="task-title">Title</label>
              <input
                className={`text-input ${errors.title ? "input-invalid" : ""}`}
                id="task-title"
                placeholder="What needs doing?"
                maxLength={120}
                {...register("title")}
              />
              {errors.title && (
                <span className="field-error">{errors.title.message}</span>
              )}
            </div>
            <div className="form-field">
              <label htmlFor="task-description">
                A little context{" "}
                <span className="optional-label">Optional</span>
              </label>
              <textarea
                className={`text-input textarea-input ${errors.description ? "input-invalid" : ""}`}
                id="task-description"
                placeholder="Add a note to help future you"
                rows={4}
                maxLength={500}
                {...register("description")}
              />
              {errors.description && (
                <span className="field-error">
                  {errors.description.message}
                </span>
              )}
            </div>
            <div className="dialog-actions">
              <Dialog.Close className="button button-soft" type="button">
                Cancel
              </Dialog.Close>
              <button
                className="button button-orange"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving…" : task ? "Save changes" : "Add task"}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
