import { load as yamlLoad } from "js-yaml";
import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  const md = markdownIt({ html: true, breaks: true, typographer: false });
  eleventyConfig.setLibrary("md", md);

  eleventyConfig.addDataExtension("yml,yaml", (contents) => yamlLoad(contents));
  eleventyConfig.addFilter("md", (text) => (text ? md.render(String(text)) : ""));
  eleventyConfig.addFilter("nl2br", (text) => String(text || "").replace(/\n/g, "<br>"));

  for (const p of ["src/img", "src/files", "src/style.css", "src/gallery.js", "src/favicon.png", "src/robots.txt"]) {
    eleventyConfig.addPassthroughCopy(p);
  }
  eleventyConfig.ignores.add("src/README.md");

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
