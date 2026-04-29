import { Button } from '@/components/ui/button';

function App() {
  return (
    <div className="w-full h-dvh flex flex-col items-center justify-center gap-6 bg-neutral-50">
      <h1 className="font-semibold text-2xl text-neutral-900">
        Click the button to do nothing.
      </h1>
      <Button className="cursor-pointer px-4">Click me</Button>
    </div>
  );
}

export default App;
