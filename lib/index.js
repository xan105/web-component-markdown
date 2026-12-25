/*
Copyright (c) Anthony Beaumont
This source code is licensed under the MIT License
found in the LICENSE file in the root directory of this source tree.
*/

import { baseUrl } from "marked-base-url";
import { createSanitizer } from "./sanitizer.js"
import { parseFrontMatter } from "./frontmatter.js";
import { createMarkdownParser } from "./md.js";
import { TableOfContent } from "./toc.js";
import { Clipboard } from "./clipboard.js";

export class Markdown extends HTMLElement {

  #parser;
  #sanitizer;
  #observer;
  #metadata;

  constructor() {
    super();
    this.#parser = createMarkdownParser();
    this.#sanitizer = createSanitizer();
    this.#observer = new IntersectionObserver(this.#watch.bind(this), { 
      threshold: 0.8, 
      rootMargin: "0% 0% -80% 0%" 
    });
  }

  get src(){ 
    return this.getAttribute("src"); 
  }
  
  set src(value){
    if (value === "") {
      this.removeAttribute("src");
    } else {
      this.setAttribute("src", value);
    }
  }
  
  get integrity(){
    return this.getAttribute("integrity");
  }
  
  set integrity(value){
    if (value === "") {
      this.removeAttribute("integrity");
    } else {
      this.setAttribute("integrity", value);
    }
  }
  
  get manual(){
    return this.hasAttribute("manual");
  }
  
  set manual(value){
    if(value === true) 
      this.setAttribute("manual", "");
    else
      this.removeAttribute("manual");
  }
  
//Read only
  get rendered(){
    return this.hasAttribute("rendered");
  }
  
  get headings(){
    const headings = [...this.querySelectorAll("h1, h2, h3, h4, h5, h6")];
    const result = new TableOfContent(headings);
    return result;
  }
  
  get sanitizer(){
    return this.#sanitizer;
  }
  
  get metadata(){
    return this.#metadata;
  }
  
//Observed
  static get observedAttributes(){
    return ["src"];
  }
  
  attributeChangedCallback(name, old, value){
    if(name === "src" && old !== value && value){
      this.dispatchEvent(new CustomEvent("change"));
      if(this.manual === false) this.#render(value);
    }
  }

  #watch(entries){
    entries.map((entry) => {
      if (entry.isIntersecting) {
        this.dispatchEvent(new CustomEvent("intersect", {
          detail: { id: entry.target.id }
        }));
      }
    });
  }

//Rendering
  #postProcess(){
    //Observe headings entering viewport
      [...this.querySelectorAll("h1, h2, h3, h4, h5, h6")].forEach((el)=>{
        if(el.id && el.textContent) this.#observer.observe(el);
      });
    
    //External link should open in a new window or tab
    [...this.querySelectorAll("a[href^=\"http\"]")].forEach((href)=>{
      if(href.hostname !== location.hostname) {
        href.target = "_blank";
        href.rel = "noopener noreferrer";
      }
    });

    //Add "copy to clipboard" button to every codeblock
    [...this.querySelectorAll("pre:has(code)")].forEach((codeBlock)=>{
      codeBlock.appendChild(new Clipboard);
    });
  }

  async #render(path, sanitizer = null){
    try{
      if(!(typeof path === "string" && path.length > 0))
        throw new TypeError("Invalid path parameter");

      this.dispatchEvent(new CustomEvent("load"));
      
      const res = await fetch(path, {
        integrity: this.integrity || ""
      });
      if (!res.ok) throw new Error("HTTP Code: " + res.status);
      const markdown = await res.text();

      const prefix = path.slice(0, path.lastIndexOf("/") + 1);
      this.#parser.use(baseUrl(prefix));
      
      this.dispatchEvent(new CustomEvent("render"));
      this.#observer.disconnect();
      this.#metadata = null;
            
      const { metadata, body } = parseFrontMatter(markdown);
      this.#metadata = metadata;

      const html = await this.#parser.parse(body);
      this.setHTML(html, { 
        sanitizer: sanitizer ?? this.#sanitizer
      });
      this.setAttribute("rendered", "");

      this.#postProcess();

      this.dispatchEvent(new CustomEvent("success"));
    }catch(err){
      this.removeAttribute("rendered");
      this.dispatchEvent(new CustomEvent("failure", {
          detail: { error: err }
      }));
      throw err;
    }
  }
  
  render(sanitizer){
    return this.#render(this.src, sanitizer);
  }
  
// Misc
  estimateReadingTime(speed){
    const WPM = Number.isSafeInteger(speed) && speed > 0 ?
                speed : 265; //average reading speed of an adult (English)
  
    const text = this.innerText.trim();
    const words = text.split(/\s+/).length;
    const time = Math.ceil(words / WPM);
    return time;
  }
  
  unsafeExtend(...extensions){
    this.#parser.use(...extensions);
  }
}