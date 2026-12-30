import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "xila-web-interface/ui/select";

const ZONES = ["Africa/Abidjan", "Europe/Paris", "Europe/Podgorica"];

export function TimeZone() {
  return (
    <Select defaultValue="Europe/Paris">
      <SelectTrigger aria-label="Time zone">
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
  );
}
