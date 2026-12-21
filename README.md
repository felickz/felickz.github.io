# Felickz Blog
https://felickz.github.io/

## Welcome to GitHub Pages

You can use the [editor on GitHub](https://github.com/felickz/felickz.github.io/edit/master/README.md) to maintain and preview the content for your website in Markdown files.

Whenever you commit to this repository, GitHub Pages will run [Jekyll](https://jekyllrb.com/) to rebuild the pages in your site, from the content in your Markdown files.

## Jekyll Local
> bundle exec jekyll serve --watch

or 

> bundle exec jekyll serve --livereload

show drafts:
> bundle exec jekyll serve --watch --drafts

http://127.0.0.1:4000/

### Jekyll Themes

Your Pages site will use the layout and styles from the Jekyll theme you have selected in your [repository settings](https://github.com/felickz/felickz.github.io/settings). The name of this theme is saved in the Jekyll `_config.yml` configuration file.

#### Minima
https://github.com/jekyll/minima#customizing-templates
* [github pages supported version](https://pages.github.com/versions/) 2.5.1
  * pull layouts/includes from here: https://github.com/jekyll/minima/releases/tag/v2.5.1

The blog overrides Minima in `_layouts` and `_includes`. Edit `assets/blog.css` for colors and layout. The theme toggle and category filters use `assets/blog.js`. All posts are available with JavaScript disabled.

To customize a homepage preview, add these optional fields to a post's front matter.

```yaml
thumbnail: /assets/art/ram.webp
summary: "One BIOS change took my RAM from 2133 to 2667 MT/s. How much faster was Ollama?"
```

Use a landscape thumbnail near 8:5 with the subject centered for the square crop on phones. Posts without a thumbnail use `assets/art/computer.webp`. Categories and reading times come from the post.

### Support or Contact

Having trouble with Pages? Check out our [documentation](https://help.github.com/categories/github-pages-basics/) or [contact support](https://github.com/contact) and we’ll help you sort it out.
