import "./style.css";
import "@fontsource-variable/clarity-city";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  ChartNoAxesColumnIncreasing,
  Code2,
  Container,
  Copy,
  Cpu,
  FileText,
  GitFork,
  GitPullRequest,
  Globe,
  List,
  Menu,
  Network,
  Search,
  ShieldCheck,
  Star,
  Zap,
  createIcons,
} from "lucide";

createIcons({
  icons: {
    Activity,
    ArrowRight,
    ArrowUpRight,
    Boxes,
    ChartNoAxesColumnIncreasing,
    Code2,
    Container,
    Copy,
    Cpu,
    FileText,
    GitFork,
    GitPullRequest,
    Globe,
    List,
    Menu,
    Network,
    Search,
    ShieldCheck,
    Star,
    Zap,
  },
  attrs: { "stroke-width": 1.7 },
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".primary-nav");
const copyButton = document.querySelector(".copy-button");
const copyLabel = copyButton.querySelector("span");
const installCommand = document.querySelector("#install-command");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  nav.classList.toggle("is-open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    nav.classList.remove("is-open");
  });
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(installCommand.textContent.trim());
    copyLabel.textContent = "Copied";
  } catch {
    copyLabel.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    copyLabel.textContent = "Copy";
  }, 1800);
});
