
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

export const metadata = {
  title: "Contact • Darshan Raj",
  description: "Get in touch with Darshan Raj",
};

const CONTACTS = [
  {
    href: "mailto:darshanrajendran28@gmail.com",
    title: "Email",
    description: "Shoot me a message anytime!",
    Icon: EnvelopeIcon,
  },
  {
    href: "https://twitter.com/CallMe_Darshan",
    title: "Twitter",
    description: "Tweet at me or send me a DM.",
    Icon: FaTwitter,
  },
  {
    href: "https://linkedin.com/in/darshanraj1928",
    title: "LinkedIn",
    description: "Let’s connect professionally.",
    Icon: FaLinkedin,
  },
  {
    href: "https://github.com/darshan1928",
    title: "GitHub",
    description: "Check out my open-source work.",
    Icon: FaGithub,
  },
];

export default function ContactPage() {
  return (
    <section
      id="contact"
      className="w-full min-w-0 overflow-x-hidden py-6 text-[var(--primary-text)]"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1140px] px-4">

        <h1 className="mb-8 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
          <span className="block text-[var(--secondary-text)]">
            Let’s Create
          </span>

          <span className="block text-[var(--secondary-text)]">
            Something{" "}
            <span className="text-[var(--primary-text)]">
              Amazing
            </span>
          </span>
        </h1>

        <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {CONTACTS.map(({ href, title, description, Icon }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="
                group flex min-w-0 flex-col rounded-2xl
                border border-[var(--secondary-bg-two)]
                bg-[var(--secondary-bg)] p-6
                shadow-md transition-colors duration-300
                hover:bg-[var(--secondary-bg-two)]
                hover:shadow-lg
              "
            >
              <div className="mb-4 text-[var(--primary-text)]">
                <Icon className="h-8 w-8" />
              </div>

              <h2 className="mb-2 text-2xl font-semibold text-[var(--secondary-text)]">
                {title}
              </h2>

              <p className="mb-4 flex-1 text-[var(--secondary-text)]">
                {description}
              </p>

              <span className="break-all text-sm text-[var(--secondary-text)] underline transition-colors duration-300 group-hover:text-[var(--primary-text)]">
                {href.replace(/^.*?:\/\//, "")}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
