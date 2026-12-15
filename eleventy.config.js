import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import path from "path";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("img");
  eleventyConfig.addPassthroughCopy("vid");
  eleventyConfig.addPassthroughCopy("src");
  eleventyConfig.addPassthroughCopy("scripts.js");
  eleventyConfig.addPassthroughCopy({ "img/favicon": "/" });

  eleventyConfig.addCollection("projectsByCategory", function (collectionApi) {
    const groups = {};

    const items = collectionApi.getFilteredByTag("projects");

    items.forEach((item) => {
      let category = path.basename(path.dirname(item.inputPath));
      if (category == "projects"){
          category = "other";
          console.log(category);
      }
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(item);
    });

    const sortedGroups = {};
    Object.keys(groups)
      .sort((a, b) => a.localeCompare(b))
      .forEach((category) => {
        sortedGroups[category] = groups[category];
      });

      return sortedGroups;
  });
}
