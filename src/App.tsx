import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';
import { Button, Input, Select } from './components';
import {
  IconCircle1,
  IconCircle2,
  IconCircle3,
  IconCircle4,
  IconCircle5,
  IconCircle6,
  IconCircle7,
} from '@tabler/icons-react';
import { useState } from 'react';

interface MockType {
  id: string;
  value: string;
  icon?: React.JSX.Element;
}
const mockList: MockType[] = [
  { id: '1', value: 'one', icon: <IconCircle1 /> },
  { id: '2', value: 'two', icon: <IconCircle2 /> },
  { id: '3', value: 'three', icon: <IconCircle3 /> },
  { id: '4', value: 'four', icon: <IconCircle4 /> },
  { id: '5', value: 'five', icon: <IconCircle5 /> },
  { id: '6', value: 'six', icon: <IconCircle6 /> },
  { id: '7', value: 'seven', icon: <IconCircle7 /> },
];

function App() {
  const [single, setSingle] = useState<MockType | null>(mockList[2]);
  const [multi, setMulti] = useState<MockType[]>([mockList[0], mockList[2]]);

  return (
    <>
      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer">
        <div className="flex gap-2 p-4">
          <Button size="sm">Кнопа</Button>
          <Button size="md" color="secondary">
            Кнопа
          </Button>
          <Button size="md" color="danger">
            Кнопа
          </Button>
          <Button size="md" variant="outline">
            Кнопа
          </Button>
          <Button size="md" variant="outline" color="danger">
            Кнопа
          </Button>
          <Button size="md" variant="outline" color="secondary">
            Кнопа
          </Button>
          <Button size="md" variant="flat" color="primary">
            Кнопа
          </Button>
          <Button size="md" variant="ghost" color="primary">
            Кнопа
          </Button>
          <Button size="md" variant="solid" color="gray">
            Кнопа
          </Button>
          <Button size="lg">КНОПА</Button>
          <Button size="xl" variant="ghost">
            Кнопа
          </Button>
        </div>
        <div className="flex gap-2 p-4">
          <Input variant="solid" clearable />
          <Input variant="outline" color="danger" clearable />
          <Input variant="outline" color="primary" clearable />
          <Input variant="flat" clearable />
          <Input variant="ghost" color="primary" clearable />
          <Input variant="flat" color="gray" inputSize="lg" clearable />
        </div>
        <div className="flex gap-2 p-4">
          <Select<MockType>
            options={mockList}
            color="secondary"
            size="xl"
            optionContent={(option) => (
              <div className="flex gap-2 items-center">
                {option.icon}
                {option.value}
              </div>
            )}
            singleButtonContent={(value) => (
              <div className="flex gap-2 items-center">
                {value.icon}
                {value.value}
              </div>
            )}
            withCheckIcon="end"
            value={single}
            onChange={setSingle}
            clearable
          />
          <Select
            options={mockList}
            variant="solid"
            withCheckIcon="end"
            clearable
          />
          <Select<MockType>
            options={mockList}
            variant="ghost"
            multiple
            withCheckIcon="end"
            value={multi}
            onChange={setMulti}
            clearable
          />
          <Select options={mockList} variant="flat" />
        </div>
      </section>
    </>
  );
}

export default App;
