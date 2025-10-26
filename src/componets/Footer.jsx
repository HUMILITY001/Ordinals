
export default function Footer() {
  return (
    <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
      <p className="sm:text-sm text-xs text-blue-800">
        <strong>💡 How it works:</strong> Alerts trigger when price reaches your
        target (at or below/above). Prices update every 10 seconds in demo mode.
        Click "Enable Notifications" for desktop alerts! Note: make sure your browser notification is ON.
      </p>
    </div>
  );
}
