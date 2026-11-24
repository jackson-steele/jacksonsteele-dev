import Link from "next/link";
import PageHeader from "../../../components/PageHeader";
import CallToAction from "../../../components/CallToAction";
import Footer from "../../../components/Footer";

const p = { fontSize: "20px" } as const;

export default function GestureControllerPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHeader
        title="Gesture Controller"
        intro="A Mac menu bar app that watches my webcam and turns head gestures into keyboard shortcuts."
        coverPhoto="/images/personal-projects/gesture-controller-card.webp"
        coverCaption="An illustration of the idea: flick your head left, and your Mac moves one desktop to the left."
      />

      <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col gap-8">
        <section className="flex flex-col gap-4">
          <h3>The idea</h3>
          <p style={p}>
            On a MacBook trackpad, a three-finger swipe switches between desktops, opens Mission Control, or shows all of an app&apos;s windows. I use those constantly&mdash;but when I&apos;m at a desk with an external keyboard and mouse, they&apos;re gone. Gesture Controller brings them back using the webcam: flick your head left or right to switch desktops, up for Mission Control, and down to see an app&apos;s windows.
          </p>
          <p style={p}>
            Under the hood, it doesn&apos;t fake trackpad gestures. It tracks your face with Google&apos;s MediaPipe, recognizes the gesture, and presses the keyboard shortcut that the trackpad gesture would have triggered. Any gesture can be mapped to any shortcut in a simple config file.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h3>Making it livable</h3>
          <p style={p}>
            Recognizing a gesture is the easy part. An app that watches your webcam all day has to be cheap to run and hard to trigger by accident, so most of the work went into the parts you shouldn&apos;t notice:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-2" style={p}>
            <li><strong>Adaptive frame rate.</strong> When there&apos;s no face in view, it checks just twice a second. It speeds up to 30 frames per second only while a gesture is in progress.</li>
            <li><strong>Automatic pausing.</strong> It pauses&mdash;and releases the camera, so the camera light turns off&mdash;when the screen locks, the display or computer sleeps, or (optionally) the laptop is on battery.</li>
            <li><strong>Guardrails.</strong> A cooldown after every gesture, a global hotkey to pause, and a test set of recordings of me reading, typing, and talking that must never fire anything.</li>
            <li><strong>Privacy.</strong> Everything runs locally. Its recording tool saves face landmark positions only, never images.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-4">
          <h3>How it fits with Gesture Lab</h3>
          <p style={p}>
            Gesture Controller is deliberately just the runtime: camera, tracking, dispatch, and the menu bar. The gestures themselves are designed and validated in{" "}
            <Link href="/personal-projects/gesture-lab" className="underline">
              Gesture Lab
            </Link>
            , then dropped in as files. Adding a new gesture means adding a file and a line of config, with no changes to the app.
          </p>
          <p style={p}>
            The app itself is built and packaged; the next step is designing the four head flicks in Gesture Lab and living with them for a while to see which ones I actually use.
          </p>
        </section>
      </div>

      <CallToAction />
      <Footer />
    </main>
  );
}
