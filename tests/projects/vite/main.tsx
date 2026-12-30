import "xila-web-interface/fonts.css";
import "xila-web-interface/style.css";
import "xila-web-interface/parts.css";

import { createRoot } from "react-dom/client";
import { ThemeButton } from "xila-web-interface/parts/theme_button";
import { Button } from "xila-web-interface/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "xila-web-interface/ui/dialog";

createRoot(document.body).render(
  <>
    <ThemeButton labels={{ light: "Light theme", dark: "Dark theme" }} />
    <Dialog>
      <DialogTrigger render={<Button />}>Open</DialogTrigger>
      <DialogContent>
        <DialogTitle>Title</DialogTitle>
      </DialogContent>
    </Dialog>
  </>,
);
