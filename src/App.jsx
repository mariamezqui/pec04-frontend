import ProjectsPage from "./pages/ProjectsPage";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Mi portfolio</h1>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">
        <ProjectsPage />
      </main>
    </div>
  );
}

export default App;