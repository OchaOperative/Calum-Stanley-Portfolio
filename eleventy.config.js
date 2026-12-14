import { EleventyHtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
    eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
    eleventyConfig.addPassthroughCopy("img");
    eleventyConfig.addPassthroughCopy("vid");
    eleventyConfig.addPassthroughCopy("src/styling.css");
    eleventyConfig.addPassthroughCopy("scripts.js");
    eleventyConfig.addPassthroughCopy({ "img/favicon": "/" })

    eleventyConfig.addCollection("projectsByTag", function (collectionApi) {
        const groups = {};

        const items = collectionApi.getFilteredByTag("projects");

        items.forEach((item) => {
            const tags = item.data.tags || [];
            tags.forEach((tag) => {
                if (tag != "projects") {
                    if (!groups[tag]) {
                        groups[tag] = [];
                    }
                    groups[tag].push(item);

                }

            });
        });

        return groups;
    })
}