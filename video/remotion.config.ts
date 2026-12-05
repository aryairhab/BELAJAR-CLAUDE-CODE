import { Config } from "@remotion/cli/config";

// The sandbox cannot download Remotion's own browser, so use the preinstalled Chromium.
Config.setBrowserExecutable("/opt/pw-browsers/chromium");
Config.setConcurrency(3);
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
