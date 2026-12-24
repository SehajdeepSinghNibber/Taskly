import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCheck,
  Circle,
  Command,
  Search,
  Sparkles,
} from "lucide-react";
import { Brand } from "@/components/landing/brand";
import { LandingNav } from "@/components/landing/landing-nav";
import { MotionReveal } from "@/components/motion-reveal";

const previewTasks = [
  {
    title: "Shape the launch story",
    note: "Write the first draft",
    date: "Today",
  },
  {
    title: "Review product notes",
    note: "Pull out the open questions",
    date: "Today",
  },
  {
    title: "Send the Friday update",
    note: "Keep it short and clear",
    date: "Tomorrow",
  },
];

export function LandingContent() {
  return (
    <>
      <LandingNav />
      <main>
        <section className="hero-section page-wrap">
          <MotionReveal className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-spark">
                <Sparkles size={14} />
              </span>{" "}
              Make space for the work that matters
            </p>
            <h1>
              A little more order.
              <br />
              <span>A lot more room</span>
              <br />
              to think.
            </h1>
            <p className="hero-description">
              Taskly gives your daily to-dos a clear place to land, so you can
              focus on what comes next.
            </p>
            <div className="hero-actions">
              <a href="/signup/" className="button button-orange">
                Get started for free <ArrowUpRight size={16} />
              </a>
              <a href="#how-it-works" className="text-link">
                See how it works <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="hero-note">
              <span className="online-mark" /> No setup maze. Just your next
              task.
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12} className="preview-wrap">
            <div className="preview-orbit preview-orbit-one" />
            <div className="preview-orbit preview-orbit-two" />
            <div className="dashboard-preview" aria-hidden="true">
              <div className="preview-sidebar">
                <div className="preview-brand">
                  <span className="preview-brand-icon">
                    <Check size={13} strokeWidth={3} />
                  </span>{" "}
                  taskly
                </div>
                <div className="preview-side-label">WORKSPACE</div>
                <div className="preview-side-item preview-side-active">
                  <CheckCheck size={15} /> My tasks <span>8</span>
                </div>
                <div className="preview-side-item">
                  <CalendarDays size={15} /> Upcoming
                </div>
                <div className="preview-side-bottom">
                  <span className="preview-avatar">A</span>
                  <span>
                    Alex Morgan<small>Personal space</small>
                  </span>
                </div>
              </div>
              <div className="preview-main">
                <div className="preview-topline">
                  <span>MY TASKS</span>
                  <span>
                    <Command size={12} /> K
                  </span>
                </div>
                <div className="preview-title-row">
                  <div>
                    <p>Tuesday, October 22</p>
                    <h2>A clear day ahead.</h2>
                  </div>
                  <span className="preview-add">+</span>
                </div>
                <div className="preview-search">
                  <Search size={14} /> Find a task <kbd>⌘ K</kbd>
                </div>
                <div className="preview-section-title">
                  YOUR LIST <span>03</span>
                </div>
                <div className="preview-task-list">
                  {previewTasks.map((task) => (
                    <div className="preview-task" key={task.title}>
                      <span className="preview-check" />
                      <span className="preview-task-copy">
                        <strong>{task.title}</strong>
                        <small>{task.note}</small>
                      </span>
                      <span className="preview-task-date">{task.date}</span>
                    </div>
                  ))}
                </div>
                <div className="preview-bottom">
                  <span>
                    <Circle size={8} fill="currentColor" /> 3 tasks in view
                  </span>
                  <span>
                    View all <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </div>
            <div className="preview-caption">
              <span className="caption-line" /> A calmer way to get things done
            </div>
          </MotionReveal>
        </section>

        <section className="benefit-strip page-wrap" id="why-taskly">
          <MotionReveal className="benefit-intro">
            <span className="section-index">01 / A simpler rhythm</span>
            <h2>
              Less keeping track.
              <br />
              <span>More moving forward.</span>
            </h2>
            <p>
              Your plans should help you feel clear, not add another thing to
              manage.
            </p>
          </MotionReveal>
          <div className="benefit-list">
            <MotionReveal delay={0.04} className="benefit-row">
              <span className="benefit-number">01</span>
              <span className="benefit-icon benefit-icon-orange">
                <CheckCheck size={20} />
              </span>
              <div>
                <h3>One place for your day</h3>
                <p>
                  Keep the small stuff visible and the important stuff close.
                </p>
              </div>
              <ArrowUpRight size={18} className="benefit-arrow" />
            </MotionReveal>
            <MotionReveal delay={0.1} className="benefit-row">
              <span className="benefit-number">02</span>
              <span className="benefit-icon benefit-icon-yellow">
                <CalendarDays size={20} />
              </span>
              <div>
                <h3>A list that stays light</h3>
                <p>Add a task in seconds. Find it again without a hunt.</p>
              </div>
              <ArrowUpRight size={18} className="benefit-arrow" />
            </MotionReveal>
            <MotionReveal delay={0.16} className="benefit-row">
              <span className="benefit-number">03</span>
              <span className="benefit-icon benefit-icon-dark">
                <Sparkles size={20} />
              </span>
              <div>
                <h3>Focus that feels like yours</h3>
                <p>
                  A clean workspace that gets out of the way when you need it.
                </p>
              </div>
              <ArrowUpRight size={18} className="benefit-arrow" />
            </MotionReveal>
          </div>
        </section>

        <section className="workflow-section" id="how-it-works">
          <div className="workflow-inner page-wrap">
            <MotionReveal className="workflow-copy">
              <span className="section-index">02 / Start where you are</span>
              <h2>
                From “I should”
                <br />
                to <em>done for today.</em>
              </h2>
              <p>
                Give every task a title, add a little context, then come back to
                the list when you’re ready. No ceremony required.
              </p>
              <a href="/signup/" className="button button-dark">
                Make your first list <ArrowUpRight size={16} />
              </a>
            </MotionReveal>
            <MotionReveal delay={0.12} className="workflow-art" ariaHidden>
              <div className="workflow-paper paper-back">
                <span>01</span>
                <i />
              </div>
              <div className="workflow-paper paper-front">
                <span className="paper-dot">
                  <Check size={15} />
                </span>
                <div>
                  <strong>Choose one thing</strong>
                  <small>Give it a clear next step</small>
                </div>
                <span className="paper-spark">✳</span>
              </div>
              <div className="workflow-stamp">
                ONE THING
                <br />
                AT A TIME
              </div>
              <div className="workflow-scribble">
                keep it simple <ArrowDownRight size={20} />
              </div>
            </MotionReveal>
          </div>
        </section>

        <section className="closing-cta page-wrap">
          <MotionReveal className="closing-inner">
            <div>
              <span className="section-index">A clearer day starts here</span>
              <h2>
                Your next thing
                <br />
                is waiting.
              </h2>
            </div>
            <a href="/signup/" className="button button-orange">
              Create your free account <ArrowUpRight size={16} />
            </a>
          </MotionReveal>
        </section>
      </main>
      <footer className="site-footer page-wrap">
        <Brand />
        <span>Make room for what matters.</span>
        <span>© 2026 Taskly</span>
      </footer>
    </>
  );
}
