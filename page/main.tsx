import { ChevronDownIcon } from "lucide-react";
import { StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Logo } from "xila-web-interface/parts/logo";
import { PolicyProvider } from "xila-web-interface/parts/policy_provider";
import {
  ProportionalBar,
  ProportionalBarLegend,
} from "xila-web-interface/parts/proportional_bar";
import { ThemeButton } from "xila-web-interface/parts/theme_button";
import { Button, buttonVariants } from "xila-web-interface/ui/button";
import { Checkbox } from "xila-web-interface/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "xila-web-interface/ui/collapsible";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "xila-web-interface/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldTitle,
} from "xila-web-interface/ui/field";
import { Input } from "xila-web-interface/ui/input";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "xila-web-interface/ui/progress";
import { RadioGroup, RadioGroupItem } from "xila-web-interface/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "xila-web-interface/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "xila-web-interface/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "xila-web-interface/ui/tabs";

const ZONES = [
  "Africa/Abidjan",
  "Africa/Cairo",
  "America/New_York",
  "Asia/Tokyo",
  "Europe/Paris",
  "Europe/Podgorica",
  "Europe/Prague",
  "Pacific/Auckland",
];
const APPLICATIONS = [
  { name: "Calculator", version: "0.1.0", size: "148 KiB" },
  { name: "Weather", version: "0.2.1", size: "312 KiB" },
];
const FILES = [
  [
    "calculator.wasm",
    "/system/applications/calculator",
    "2026-12-28",
    "148 KiB",
  ],
  ["weather.wasm", "/system/applications/weather", "2026-12-29", "312 KiB"],
];
const VIEWS = [
  "Overview",
  "Applications",
  "Files",
  "Network",
  "Accounts",
  "Firmware",
];
const BOARDS = ["WT32-SC01", "WT32-SC01 Plus", "Arduino Nano 33 BLE"];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title}>
      <h2>{title}</h2>
      <div className="stack">{children}</div>
    </section>
  );
}

function Buttons() {
  return (
    <Section title="Button">
      <div className="row">
        <Button>Update</Button>
        <Button variant="outline">Remove</Button>
        <Button variant="destructive">Erase the board</Button>
        <Button variant="link">Show the log</Button>
      </div>
      <div className="row">
        <Button size="sm">Update</Button>
        <Button size="sm" variant="outline">
          Remove
        </Button>
        <Button disabled>Not available</Button>
        <Button aria-disabled>Working</Button>
        <a className={buttonVariants({ variant: "outline" })} href="#link">
          A link as a button
        </a>
      </div>
    </Section>
  );
}

function Fields() {
  const [name, setName] = useState("my board");
  const isWrong = !/^[a-z0-9-]+$/.test(name);
  return (
    <Section title="Field, input, select and checkbox">
      <div className="fields">
        <Field>
          <FieldLabel htmlFor="zone">Time zone</FieldLabel>
          <Select defaultValue="Europe/Paris" name="zone">
            <SelectTrigger id="zone">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {ZONES.map((zone) => (
                <SelectItem key={zone} value={zone}>
                  {zone}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field data-invalid={isWrong}>
          <FieldLabel htmlFor="name">Name of the board</FieldLabel>
          <Input
            id="name"
            autoComplete="off"
            spellCheck={false}
            value={name}
            aria-invalid={isWrong}
            aria-describedby="name-rule"
            onChange={(event) => setName(event.target.value)}
          />
          {isWrong ? (
            <FieldError id="name-rule">
              Use small letters, digits and hyphens.
            </FieldError>
          ) : (
            <FieldDescription id="name-rule">
              The name on the network.
            </FieldDescription>
          )}
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input id="password" type="password" autoComplete="off" />
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="address">Address</FieldLabel>
          <Input id="address" disabled defaultValue="192.0.2.1" />
        </Field>
      </div>
      <Field orientation="horizontal">
        <Checkbox id="open" />
        <FieldLabel htmlFor="open">This network has no password</FieldLabel>
      </Field>
    </Section>
  );
}

function Choices() {
  return (
    <Section title="Radio group">
      <Field>
        <FieldTitle id="board">Board</FieldTitle>
        <RadioGroup defaultValue={BOARDS[0]} aria-labelledby="board">
          {BOARDS.map((board, index) => (
            <Field key={board} orientation="horizontal">
              <RadioGroupItem id={`board-${index}`} value={board} />
              <FieldLabel htmlFor={`board-${index}`}>{board}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </Field>
    </Section>
  );
}

function Applications() {
  return (
    <Section title="Table">
      <Table aria-label="Applications">
        <TableHeader>
          <TableRow>
            <TableHead>Application</TableHead>
            <TableHead>Version</TableHead>
            <TableHead>Size</TableHead>
            <TableHead className="end">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {APPLICATIONS.map(({ name, version, size }) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell className="mono">{version}</TableCell>
              <TableCell className="mono">{size}</TableCell>
              <TableCell className="end">
                <Button
                  size="sm"
                  variant="outline"
                  aria-label={`Remove ${name}`}
                >
                  Remove
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Table aria-label="Files">
        <TableHeader>
          <TableRow>
            <TableHead>File</TableHead>
            <TableHead>Directory</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Size</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {FILES.map(([file = "", ...cells]) => (
            <TableRow key={file}>
              <TableCell className="mono">
                <a href={`#${file}`}>{file}</a>
              </TableCell>
              {cells.map((cell) => (
                <TableCell key={cell} className="mono">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Section>
  );
}

function Installation() {
  return (
    <Section title="Dialog">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          Install Weather
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Install Weather?</DialogTitle>
          </DialogHeader>
          <div className="dialog-text">
            <DialogDescription>
              The installation needs 312 KiB. The files of the board stay.
            </DialogDescription>
            <pre>Weather asks for: network</pre>
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Cancel
            </DialogClose>
            <DialogClose render={<Button />}>Install</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Section>
  );
}

function FirmwareUpdate() {
  return (
    <Section title="Progress and collapsible">
      <Progress value={42} className="wide">
        <ProgressLabel>Write the firmware</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Collapsible>
        <CollapsibleTrigger render={<Button variant="link" size="sm" />}>
          Log <ChevronDownIcon />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <pre>{"0.0 s: Connect to the board\n4.8 s: Write the firmware"}</pre>
        </CollapsibleContent>
      </Collapsible>
    </Section>
  );
}

function Storage() {
  return (
    <Section title="Proportional bar">
      <ProportionalBar
        parts={[
          { name: "Weather", share: 312, tone: "signal" },
          { name: "Calculator", share: 148, tone: "strong" },
          { name: "Other files", share: 420, tone: "quiet" },
          { name: "Free", share: 1168, tone: "free" },
        ]}
      />
      <ProportionalBarLegend
        entries={[
          { name: "An update is available", tone: "signal" },
          { name: "Applications", value: "460 KiB", tone: "strong" },
          { name: "Other files", value: "420 KiB", tone: "quiet" },
          { name: "Free", value: "1168 KiB", tone: "free" },
        ]}
      />
    </Section>
  );
}

function Systems() {
  return (
    <Section title="Tabs">
      <Tabs defaultValue="linux" className="wide">
        <TabsList variant="line">
          <TabsTrigger value="linux">Linux</TabsTrigger>
          <TabsTrigger value="macos">macOS</TabsTrigger>
          <TabsTrigger value="windows">Windows</TabsTrigger>
        </TabsList>
        <TabsContent value="linux">
          <p>Your account needs access to the serial port.</p>
        </TabsContent>
        <TabsContent value="macos">
          <p>The serial port needs no change.</p>
        </TabsContent>
        <TabsContent value="windows">
          <p>Some boards need a driver.</p>
        </TabsContent>
      </Tabs>
      {(["line", "default"] as const).map((variant) => (
        <Tabs key={variant} defaultValue="Overview" className="wide">
          <TabsList variant={variant} aria-label={`Views, ${variant}`}>
            {(variant === "line" ? VIEWS : VIEWS.slice(0, 3)).map((view) => (
              <TabsTrigger key={view} value={view}>
                {view}
              </TabsTrigger>
            ))}
          </TabsList>
          {VIEWS.map((view) => (
            <TabsContent key={view} value={view}>
              <p>{view}</p>
            </TabsContent>
          ))}
        </Tabs>
      ))}
    </Section>
  );
}

function Page() {
  return (
    <>
      <header>
        <div className="wrap">
          <a className="home" href="#home" aria-label="Xila">
            <Logo />
          </a>
          <nav data-slot="navigation" aria-label="Views">
            <a href="#components" aria-current="page">
              Components
            </a>
            <a href="#applications">Applications</a>
            <a href="#settings">Settings</a>
          </nav>
          <ThemeButton
            className="theme"
            labels={{
              light: "Use the light theme",
              dark: "Use the dark theme",
            }}
          />
        </div>
      </header>
      <main className="wrap">
        <h1>Components</h1>
        <Buttons />
        <Fields />
        <Choices />
        <Applications />
        <Installation />
        <FirmwareUpdate />
        <Storage />
        <Systems />
      </main>
    </>
  );
}

const root = document.getElementById("page");
if (root)
  createRoot(root).render(
    <StrictMode>
      <PolicyProvider>
        <Page />
      </PolicyProvider>
    </StrictMode>,
  );
