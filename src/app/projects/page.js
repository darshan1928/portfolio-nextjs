// app/projects/page.js

import { WrenchIcon } from "@heroicons/react/24/outline";

export const metadata = {
  title: "Blog • Under Construction",
  description: "Our blog is coming soon!",
};

export default function ProjectPage() {
  return (
     <div className="h-full w-full flex justify-center items-center">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white">
          Something Great Is Coming
        </h1>
        <p className="text-lg text-gray-400">
          I&apos;m currently working on showcasing my projects.
          Stay tuned for updates!
        </p>
      </div>
    </div>
  );
}
