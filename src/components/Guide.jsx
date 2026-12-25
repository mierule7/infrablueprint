import { useEffect, useState } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import TopologyMap from './TopologyMap';
import Code from './Inspector';

const WHAT = {
  laptop: 'You, the person writing the change.',
  github: 'Where the files are saved, with their history.',
  'repo-server': 'The part of ArgoCD that reads files from Git.',
  'app-controller': 'The part of ArgoCD that compares and fixes.',
  'k8s-api': 'The front desk of Kubernetes. All requests go here.',
  worker: 'A machine that runs your app.',
  eso: 'External Secrets Operator: fetches passwords for the cluster.',
  vault: 'A locked safe for passwords.',
  pod: 'One running copy of your app.',
  'rollout-controller': 'Releases a new version a little at a time.',
  ingress: 'The traffic director for visitors.',
  prometheus: 'Collects numbers, such as how many errors happen.',
  'ci-runner': 'A machine that runs automatic jobs.',
  terraform: 'A tool that builds servers from a file.',
  aws: 'Amazon’s rented computers.',
  'terraform-state': 'Terraform’s record of what it has built.',
};
const btn = 'px-5 py-3 rounded-lg font-bold cursor-pointer disabled:opacity-30 ';

export default function Guide({ data, index, setIndex, onQuiz }) {
  const [picked, setPicked] = useState(null);
  const [showCode, setShowCode] = useState(false);
  const step = data.steps[index];
  const last = data.steps.length - 1;
  const go = (i) => { setPicked(null); setIndex(Math.max(0, Math.min(last, i))); };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'SELECT') return;
      const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (move) { setPicked(null); setIndex((i) => Math.max(0, Math.min(last, i + move))); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [last, setIndex]);

  return (
    <main className="flex-1 overflow-y-auto p-3 flex flex-col gap-3 font-sans">
      <div className="h-[45vh] shrink-0 bg-gray-800 rounded-lg">
        <ReactFlowProvider>
          <TopologyMap step={step} visibleNodes={data.visibleNodes} onPick={setPicked} />
        </ReactFlowProvider>
      </div>
      <p className="text-center text-sm text-yellow-300" aria-live="polite">
        {picked ? WHAT[picked] : 'Tap any box to find out what it is.'}
      </p>
      <section className="w-full max-w-2xl mx-auto">
        <div className="flex gap-1 mb-3">
          {data.steps.map((s, i) => (
            <button key={s.id} aria-label={`Step ${i + 1}`} onClick={() => go(i)}
              className={`h-3 flex-1 rounded-full cursor-pointer ${i <= index ? 'bg-blue-500' : 'bg-gray-600'}`} />
          ))}
        </div>
        <p className="text-gray-400">Step {index + 1} of {last + 1}</p>
        <h2 className="text-2xl font-bold">{step.title}</h2>
        <p className="text-lg text-gray-200 mt-1">{step.lesson}</p>
        <div className="flex justify-between mt-4">
          <button className={btn + 'bg-gray-700'} disabled={index === 0} onClick={() => go(index - 1)}>Back</button>
          {index < last
            ? <button className={btn + 'bg-blue-600'} onClick={() => go(index + 1)}>Next step</button>
            : <button className={btn + 'bg-green-600'} onClick={onQuiz}>Take the quiz</button>}
        </div>
        <button className="mt-4 underline text-blue-300 cursor-pointer" onClick={() => setShowCode(!showCode)}>
          {showCode ? 'Hide the real code' : 'Show the real code'}
        </button>
        {showCode && <div className="h-72 mt-2"><Code step={step} /></div>}
      </section>
    </main>
  );
}
