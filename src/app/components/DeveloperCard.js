
"use client";

import { useState } from "react";
import Image from "next/image";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";
import {
  FiMail,
  FiPhone,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";
import { GoLocation } from "react-icons/go";
import Link from "next/link";

const CURRENT_YEAR = new Date().getFullYear();

export default function DeveloperCard() {
  const [expanded, setExpanded] = useState(false);

  const socialLinks = [
    {
      Icon: FaLinkedin,
      href: "https://www.linkedin.com/in/darshanraj1928",
      label: "LinkedIn",
    },
    {
      Icon: FaTwitter,
      href: "https://twitter.com/CallMe_Darshan",
      label: "Twitter",
    },
    {
      Icon: FaGithub,
      href: "https://github.com/darshan1928",
      label: "GitHub",
    },
  ];

  const contacts = [
    {
      label: "Email",
      icon: FiMail,
      value: "darshanrajendran28@gmail.com",
    },
    {
      label: "Phone",
      icon: FiPhone,
      value: "+91 9048362395",
    },
    {
      label: "Location",
      icon: GoLocation,
      value: "Kerala, India",
    },
  ];

  return (
    <div
      className="
        w-full md:basis-1/4
        p-3 md:p-6 pb-8
        bg-[var(--secondary-bg)]
        rounded-4xl
        overflow-visible md:overflow-hidden
        h-auto min-h-fit md:h-[95%]
        flex flex-col
        border-2 border-[var(--secondary-bg-two)]
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between md:flex-col md:items-center md:justify-start md:space-y-4">
        <div className="flex items-center space-x-3 md:flex-col md:space-x-0 md:space-y-2 md:items-center">
          <div className="w-16 h-16 md:w-32 md:h-32 rounded-full overflow-hidden bg-[var(--secondary-bg-two)] flex-shrink-0">
            <Image
              src="/linkedin-dp-edited.jpg"
              alt="Darshan Raj"
              width={128}
              height={128}
              className="h-full w-full object-cover"
              unoptimized
            />
          </div>

          <div className="flex flex-col text-center md:gap-2">
            <h2 className="font-bold text-lg md:text-2xl text-[var(--secondary-text)]">
              Darshan Raj
            </h2>

            <span
              className="
                inline-block
                md:bg-[var(--secondary-bg-two)]
                text-[var(--secondary-text)]
                text-sm md:text-base
                font-medium
                md:px-5 py-1
                rounded-full
              "
            >
              MERN Stack Developer
            </span>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setExpanded((x) => !x)}
          className="md:hidden p-2 text-xl text-[var(--secondary-text)]"
          aria-label={expanded ? "Collapse" : "Expand"}
          aria-expanded={expanded}
        >
          {expanded ? <FiChevronUp /> : <FiChevronDown />}
        </button>
      </div>

      {/* Details */}
      <div
        className={`
          mt-4 flex flex-col
          ${expanded ? "block" : "hidden"}
          md:flex md:flex-1
        `}
      >
        {/* Top Divider */}
        <hr className="w-full border-t-[3px] border-[var(--secondary-bg-two)]" />

        {/* Contact Information */}
        <div className="mt-4 flex flex-col space-y-5 text-[var(--secondary-text)] text-sm">
          {contacts.map(({ label, icon: Icon, value }) => (
            <div
              key={label}
              className="flex items-start space-x-3 min-w-0"
            >
              <div className="icon-container w-10 h-10 md:w-12 md:h-12 rounded-xl flex-shrink-0 flex items-center justify-center">
                <Icon className="text-[var(--primary-text)] text-2xl" />
              </div>

              <div className="flex flex-col min-w-0">
                <span className="text-xs font-medium text-[var(--secondary-text)]">
                  {label}
                </span>

                <span className="break-all">
                  {value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Social Icons */}
        <div className="mt-6 flex justify-center space-x-5 text-2xl">
          {socialLinks.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--secondary-text)] hover:text-[var(--primary-text)] transition-colors"
              aria-label={label}
            >
              <Icon />
            </a>
          ))}
        </div>

        {/* Let’s Talk Button */}
        <Link
          href="/contact"
          className="
            block w-full mt-6
            bg-[var(--primary-text)]
            text-[var(--secondary-bg-two)]
            text-center
            px-6 py-2
            rounded-full
            hover:opacity-90
            transition
          "
        >
          Let’s Talk
        </Link>

        {/* Footer */}
        <div className="mt-6 pb-3">
          <hr className="w-full border-t-[3px] border-[var(--secondary-bg-two)]" />

          <div className="mt-5 text-xs text-center text-[var(--secondary-text)]">
            &copy; {CURRENT_YEAR} All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
