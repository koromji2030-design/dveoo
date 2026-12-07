import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import InstallBanner from "./components/InstallBanner";
import Workspace from "./pages/Workspace";
import Auth from "./pages/Auth";
function Router(){return <Switch><Route path="/" component={Home}/><Route path="/auth" component={Auth}/><Route path="/login" component={Auth}/><Route path="/signup" component={Auth}/><Route path="/forgot-password" component={Auth}/><Route path="/reset-password" component={Auth}/><Route path="/app" component={Workspace}/><Route path="/app/:rest*" component={Workspace}/><Route path="/find/:slug" component={Workspace}/><Route path="/404" component={NotFound}/><Route component={NotFound}/></Switch>}
export default function App(){return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster/><InstallBanner/><Router/></TooltipProvider></ThemeProvider></ErrorBoundary>}
