export default function IntroScreen({ onEnter }) {
  return (
    <main className="flex min-h-dvh items-center bg-charcoal bg-cover bg-center px-5 py-10 sm:px-[7vw]"
      style={{ backgroundImage: 'linear-gradient(90deg, rgb(10 10 9 / .75), rgb(10 10 9 / .25)), url(/images/backgrounds/intro.jpg)' }}>
      <div className="folder paper w-full max-w-xl !p-7 sm:!p-12">
        <p className="font-mono text-sm">PRIVATE INVESTIGATION DIVISION</p>
        <p className="font-mono text-sm font-bold text-red-900">CONFIDENTIAL</p>
        <h1 className="mt-8 font-mono text-4xl sm:text-6xl">THE LNN FILES</h1>
        <h2 className="mt-8 text-lg">INVESTIGATION ASSIGNMENT</h2>
        <p className="mt-3 font-mono text-lg leading-relaxed">“A person with a background in Computer Science, technical knowledge, creative problem-solving skills, and experience working on academic software and design projects has been identified for further investigation.”</p>
        <p className="mt-6 font-mono font-bold">SUBJECT: LORENE NIETES</p>
        <button className="btn mt-8 w-full bg-forest text-cream hover:bg-charcoal sm:w-auto" onClick={onEnter}>BEGIN INVESTIGATION</button>
      </div>
    </main>
  )
}