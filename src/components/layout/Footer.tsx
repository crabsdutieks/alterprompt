export function Footer() {
  return (
    <footer className="border-t border-slate-700 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="https://i.imgur.com/3UW6Eyq.jpeg" 
              alt="AlterPrompt" 
              className="w-6 h-6 rounded"
            />
            <span className="text-slate-400 text-sm">
              © 2024 AlterPrompt. Optimize your AI interactions.
            </span>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <span>Built with Convex & React</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
