import Link from "next/link";
import PageHeader from "../../../components/PageHeader";
import CallToAction from "../../../components/CallToAction";
import Footer from "../../../components/Footer";

const p = { fontSize: "20px" } as const;

export default function GestureLabPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHeader
        title="Gesture Lab"
        intro="A workbench for designing, testing, and exporting webcam gestures, so that building a gesture-controlled experience starts with a gesture that already works."
        coverPhoto="/images/personal-projects/gesture-lab-card.webp"
        coverCaption="The Gesture Lab library: my gestures up top, and a set of presets below that you can try live or copy in as a starting point."
      />

      <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col gap-8">
        <section className="flex flex-col gap-4">
          <h3>Why I built it</h3>
          <p style={p}>
            In my{" "}
            <Link href="/personal-projects/webcam-based-motion-capture" className="underline">
              webcam-based motion capture
            </Link>{" "}
            experiments, the hardest part was never the effects or the game. It was getting a gesture to fire when I meant it and <em>only</em> when I meant it. The &ldquo;fast punch&rdquo; in Project 8 is a good example: I tuned it for hours and eventually cut it, because it kept firing on movements that weren&apos;t punches.
          </p>
          <p style={p}>
            Every time, the loop was the same: guess a threshold in code, rebuild, stand up, try it, sit down, guess again. And every time I started a new project, I rewrote the gesture logic from scratch. Gesture Lab is the tool I wanted for that loop.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h3>How it works</h3>
          <p style={p}>
            The core idea is that <strong>a gesture is data, not code</strong>. Each gesture&mdash;a static pose like a T-pose, a movement like a swipe, or a sequence like &ldquo;hands up, then down&rdquo;&mdash;is a single file. There are three ways to author that file, and they all stay in sync:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-2" style={p}>
            <li><strong>Build</strong> it in a visual editor, dragging handles on a skeleton and watching live graphs of the measurements a gesture depends on.</li>
            <li><strong>Record</strong> yourself doing it a few times, and let the Lab propose conditions from those takes (which you can then edit).</li>
            <li><strong>Code</strong> it directly in the file, with a small expression language for anything the UI doesn&apos;t cover.</li>
          </ul>
          <p style={p}>
            While you work, the gesture is always under test against the live camera. When it fires, you get an obvious signal. When it doesn&apos;t, the Lab tells you <em>why</em>&mdash;which step it got stuck on, which condition failed, or which joints dropped out of frame. You can also mark &ldquo;that should have fired&rdquo; or &ldquo;that was a false fire&rdquo; with a single key, and replay the gesture against recorded clips (including &ldquo;negative&rdquo; clips of me doing normal things) to get a scorecard before trusting it.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h3>Exporting</h3>
          <p style={p}>
            The point of a gesture is to use it somewhere else, so the Lab exports each gesture with a small runtime for Unity (C#), Python, or a web app. Because the same gesture file runs in three different languages, the project includes a shared set of conformance tests that check all three runtimes fire at the same moments on the same input. If the C# version disagrees with the web version by even a frame, the tests catch it.
          </p>
          <p style={p}>
            The first project to consume these exports is{" "}
            <Link href="/personal-projects/gesture-controller" className="underline">
              Gesture Controller
            </Link>
            , a Mac menu bar app that turns head gestures into keyboard shortcuts.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h3>Building it</h3>
          <p style={p}>
            Like my other MediaPipe projects, I built Gesture Lab with Claude Code as my implementation partner. This was the most deliberately planned of them: before any code was written, the design went through three rounds of review, and it pulled in lessons from my earlier projects&mdash;especially the left/right mirroring bugs that plagued my Body Mirror experiment, which the Lab now handles in one place for every runtime.
          </p>
          <p style={p}>
            The Lab is working end to end, and my next step is tuning it against real recordings rather than synthetic test data.
          </p>
        </section>
      </div>

      <CallToAction />
      <Footer />
    </main>
  );
}
