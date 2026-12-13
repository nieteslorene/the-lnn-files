// Shared case-board background for the dashboard and all missions.
export default function Backdrop() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 bg-charcoal bg-cover bg-center"
      style={{ backgroundImage: 'linear-gradient(rgb(16 22 20 / .72), rgb(16 22 20 / .88)), url(/images/backgrounds/dashboard.jpg)' }} />
  )
}
