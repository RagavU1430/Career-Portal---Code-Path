import React from 'react';
import {
  Bot,
  Brain,
  Calculator,
  Code2,
  FileCode2,
  Gamepad2,
  Globe2,
  Languages,
  Lightbulb,
  ListOrdered,
  MonitorSmartphone,
  Play,
  Repeat2,
  Route,
  ServerCog,
  Smartphone,
  Workflow,
} from 'lucide-react';
import type { StudyModeOption } from '../../types/lesson';
import { CodeExample } from './CodeExample';
import { ConceptCard } from './ConceptCard';
import { LessonSection } from './LessonSection';

interface LessonNotesProps {
  studyMode: StudyModeOption;
}

const languageCards = [
  ['Python', 'Beginner-friendly and versatile'],
  ['Java', 'Popular object-oriented language'],
  ['C', 'Efficient language widely used in systems programming'],
  ['C++', 'Performance-oriented language used across many domains'],
  ['JavaScript', 'Core programming language of the web'],
] as const;

const beginnerMistakes = [
  ['Trying to memorize code.', 'Understand why the code works.'],
  ['Copying code without understanding.', 'Explain every important line to yourself.'],
  ['Jumping directly into advanced topics.', 'Build strong fundamentals.'],
  ['Being afraid of errors.', 'Read errors and use them as feedback.'],
  ['Only watching videos.', 'Watch, understand, practice, build.'],
] as const;

const careerUses = [
  ['Problem Solving', Brain],
  ['Automation', Workflow],
  ['Web Development', Globe2],
  ['Game Development', Gamepad2],
  ['Data Science', Calculator],
  ['Artificial Intelligence', Bot],
  ['Mobile Applications', Smartphone],
  ['Software Engineering', ServerCog],
  ['Career Opportunities', MonitorSmartphone],
] as const;

export const LessonNotes: React.FC<LessonNotesProps> = ({ studyMode }) => {
  const isVideoFocused = studyMode === 'video';

  return (
    <div id="lesson-notes" className="space-y-6 scroll-mt-28">
      <LessonSection
        id="what-is-programming"
        eyebrow="CODEPATH Explanation"
        title="What is Programming?"
        description="Programming is the process of creating and organizing instructions that tell a computer or software system what to do."
      >
        <div className="space-y-5">
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            A human starts with a problem. The programmer breaks that problem into
            precise instructions. Those instructions become a program, the computer
            follows the program, and the learner or user gets a result.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {['Human Problem', 'Instructions', 'Program', 'Computer', 'Result'].map((step, index) => (
              <div
                key={step}
                className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 text-center"
              >
                <span className="block text-xs font-mono text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="mt-1 block text-sm font-bold text-slate-100">{step}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
            <h3 className="text-sm font-bold text-slate-100 mb-3">Real-world analogy: making tea</h3>
            <ol className="grid sm:grid-cols-5 gap-2 text-sm text-slate-300">
              {['Boil water.', 'Add tea.', 'Add milk.', 'Add sugar.', 'Serve.'].map((step) => (
                <li key={step} className="rounded-xl bg-slate-900/80 border border-slate-800 p-3">
                  {step}
                </li>
              ))}
            </ol>
            <p className="text-sm text-slate-400 leading-relaxed mt-4">
              A computer also follows instructions, but those instructions must be
              written in a language and structure that the computer system can process.
            </p>
          </div>

          <div className="rounded-xl bg-primary/10 border border-primary/25 p-4">
            <p className="text-[11px] uppercase tracking-wider font-mono font-bold text-primary">
              According to MDN
            </p>
            <p className="text-sm text-slate-300 leading-relaxed mt-2">
              MDN describes computer programming as composing and organizing instructions
              for a computer or software program in a language the system can understand.
              CODEPATH uses that idea here to explain programming as precise instruction
              design, not memorizing syntax.
            </p>
            <p className="text-xs font-mono text-slate-500 mt-3">
              Source: MDN Web Docs
            </p>
          </div>
        </div>
      </LessonSection>

      <details
        open={!isVideoFocused}
        className="group rounded-xl border border-slate-800 bg-slate-900/88 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur"
      >
        <summary className="cursor-pointer list-none p-5 sm:p-6 flex items-center justify-between gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-xl">
          <span>
            <span className="block text-[11px] uppercase tracking-wider font-mono font-bold text-primary">
              📚 Lesson Notes
            </span>
            <span className="block text-xl sm:text-2xl font-black text-slate-100 tracking-tight">
              Source-based learning notes
            </span>
            <span className="block text-sm text-slate-400 mt-1">
              {isVideoFocused
                ? 'Notes are collapsed in Watch Video mode. Open them anytime.'
                : 'Original CODEPATH explanations with source attribution.'}
            </span>
          </span>
          <span className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-xs font-mono text-slate-300">
            Toggle
          </span>
        </summary>

        <div className="px-5 sm:px-6 pb-6 space-y-6">
          <LessonSection
            id="what-is-a-program"
            eyebrow="CODEPATH Explanation"
            title="What is a Program?"
            description="A program is a collection or sequence of instructions designed to perform a task."
            muted
          >
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  'Calculator',
                  'Web browser',
                  'Game',
                  'Mobile application',
                  'Banking system',
                  'AI application',
                  'Website',
                ].map((example) => (
                  <div
                    key={example}
                    className="rounded-xl bg-slate-900/80 border border-slate-800 p-3 text-sm text-slate-300"
                  >
                    {example}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {['Problem', 'Algorithm', 'Program', 'Execution', 'Output'].map((step, index) => (
                  <div
                    key={step}
                    className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 text-center"
                  >
                    <span className="block text-xs font-mono text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block text-sm font-bold text-slate-100">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </LessonSection>

          <LessonSection
            id="how-programming-works"
            eyebrow="CODEPATH Explanation"
            title="How Programming Works"
            description="Programming usually moves from a human problem to logic, source code, language tools, execution, and output."
            muted
          >
            <div className="space-y-5">
              <div className="grid md:grid-cols-3 gap-3">
                {[
                  ['Human Problem', 'A goal that needs a useful result.'],
                  ['Algorithm / Logic', 'The step-by-step idea for solving the problem.'],
                  ['Source Code', 'The written instructions in a programming language.'],
                  ['Language Tools', 'Compilers, interpreters, runtimes, or virtual machines.'],
                  ['Execution', 'The system processes the instructions.'],
                  ['Output', 'The visible result, stored data, action, or response.'],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="rounded-xl bg-slate-950/70 border border-slate-800 p-4"
                  >
                    <h3 className="text-sm font-bold text-slate-100">{title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mt-1">{description}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Different languages and environments use different combinations of
                compilation, interpretation, virtual machines, and runtime systems. At
                this stage, focus on the pattern: write instructions, let the language
                tools process them, then observe the output.
              </p>
            </div>
          </LessonSection>

          <LessonSection
            id="languages"
            eyebrow="Source-informed explanation"
            title="Programming Languages"
            description="Programming languages let humans express computational instructions in a structured form."
            muted
          >
            <div className="space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                MDN lists languages such as C++, Java, JavaScript, Python, Ruby, and
                Rust as examples of ways instructions can be written for computers.
                Python documentation is useful here because Python gives beginners a
                readable example of source code and interpreter-based execution.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {languageCards.map(([title, description]) => (
                  <div
                    key={title}
                    className="rounded-xl bg-slate-950/70 border border-slate-800 p-4"
                  >
                    <Languages className="w-5 h-5 text-primary mb-3" />
                    <h3 className="text-sm font-bold text-slate-100">{title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mt-1">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs font-mono text-slate-500">
                Sources: MDN Web Docs, Python Documentation
              </p>
            </div>
          </LessonSection>

          <LessonSection
            id="code-example"
            eyebrow="Python example"
            title="Python Code Example"
            description="This is a demonstration only. CODEPATH is not executing code, opening Monaco, or connecting a judge in Step 6."
            muted
          >
            <CodeExample />
          </LessonSection>

          <LessonSection
            id="algorithm-vs-program"
            eyebrow="CODEPATH Explanation"
            title="Algorithm vs Program"
            description="The algorithm describes the logic. The program expresses that logic in code."
            muted
          >
            <div className="grid md:grid-cols-2 gap-4">
              <ConceptCard
                icon={ListOrdered}
                title="ALGORITHM"
                description="Step-by-step method for solving a problem."
                accent="success"
              />
              <ConceptCard
                icon={FileCode2}
                title="PROGRAM"
                description="Implementation of instructions using a programming language."
                accent="secondary"
              />
            </div>
            <div className="mt-4 rounded-xl bg-slate-950/70 border border-slate-800 p-4">
              <h3 className="text-sm font-bold text-slate-100">Problem: Find the larger of two numbers</h3>
              <ol className="mt-3 space-y-2 text-sm text-slate-300">
                <li>1. Read two numbers.</li>
                <li>2. Compare them.</li>
                <li>3. Select the larger number.</li>
                <li>4. Display the result.</li>
              </ol>
            </div>
          </LessonSection>

          <LessonSection
            id="why-learn-programming"
            eyebrow="CODEPATH Roadmap Connection"
            title="Why Learn Programming?"
            description="Programming fundamentals are the foundation for OOP, DSA, software development, data science, and AI/ML."
            muted
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {careerUses.map(([title, Icon]) => (
                <ConceptCard key={title} icon={Icon} title={title} description="A practical area built on programming fundamentals." />
              ))}
            </div>
          </LessonSection>

          <LessonSection
            id="beginner-mistakes"
            eyebrow="💡 CODEPATH TIP"
            title="Common Beginner Mistakes"
            description="Don't try to memorize programming. Focus on understanding the problem, the steps needed to solve it, and why the code works."
            muted
          >
            <div className="space-y-3">
              {beginnerMistakes.map(([mistake, better]) => (
                <div
                  key={mistake}
                  className="grid md:grid-cols-2 gap-3 rounded-xl bg-slate-950/70 border border-slate-800 p-4"
                >
                  <div>
                    <p className="text-xs font-mono font-bold text-error">Mistake</p>
                    <p className="text-sm text-slate-300 mt-1">{mistake}</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono font-bold text-success">Better</p>
                    <p className="text-sm text-slate-300 mt-1">{better}</p>
                  </div>
                </div>
              ))}
            </div>
          </LessonSection>
        </div>
      </details>
    </div>
  );
};
