import type { Metadata } from "next";
import { AboutContent } from "@/app/about/components/AboutContent";
import { PageIntro } from "@/components/common/PageIntro";

export const metadata: Metadata = {
  title: "من نحن",
  description: "تعرّف على قصة صَحِيفَة ورسالتها ورؤيتها وقيمها.",
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageIntro
        eyebrow="من نحن"
        title="حياة أكثر اتزاناً، تبدأ بخطوة."
        description="صَحِيفَة علامة تهتم بأدوات التخطيط الورقية التي تساعدك على تنظيم جوانب حياتك والعودة إلى ما يهمك."
      />
      <AboutContent/>
    </main>
  );
}
