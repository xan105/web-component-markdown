---
date: 2024-02-02T04:14:54-08:00
draft: false
params:
  author: John Smith
title: Example
weight: 10
---

# h1 Heading 8-)
## h2 Heading
### h3 Heading
#### h4 Heading
##### h5 Heading
###### h6 Heading


## Horizontal Rules

___

---

***


## Typographic replacements

"Smartypants, double quotes" and 'single quotes'

## HTML

<p>
line1 <br/>
line2 <br/>
line3
</p>

## Line Break

line1
line2
line3

## Emphasis

**This is bold text**

__This is bold text__

*This is italic text*

_This is italic text_

~~Strikethrough~~


## Blockquotes


> Blockquotes can also be nested...
>> ...by using additional greater-than signs right next to each other...
> > > ...or with spaces between arrows.

## Lists

Unordered

+ Create a list by starting a line with `+`, `-`, or `*`
+ Sub-lists are made by indenting 2 spaces:
  - Marker character change forces new list start:
    * Ac tristique libero volutpat at
    + Facilisis in pretium nisl aliquet
    - Nulla volutpat aliquam velit
+ Very easy!

Ordered

1. Lorem ipsum dolor sit amet
2. Consectetur adipiscing elit
3. Integer molestie lorem at massa


1. You can use sequential numbers...
1. ...or keep all the numbers as `1.`

Start numbering with offset:

57. foo
1. bar


## Code

Inline `code`

Indented code

    // Some comments
    line 1 of code
    line 2 of code
    line 3 of code


Block code "fences"

```
Sample text here...
```

Syntax highlighting

```js
//this is a comment
var foo = function (bar) {
  return bar++;
};

function add(a, b) {
  return a + b;
}

class SuperSet extends Set {
  constructor(){
    super();
  }
}

console.log(foo(5));
```

## Tables

| Option | Description |
| ------ | ----------- |
| data   | path to data files to supply the data that will be passed into templates. |
| engine | engine to be used for processing templates. Handlebars is the default. |
| ext    | extension to be used for dest files. |

Right aligned columns

| Option | Description |
| ------:| -----------:|
| data   | path to data files to supply the data that will be passed into templates. |
| engine | engine to be used for processing templates. Handlebars is the default. |
| ext    | extension to be used for dest files. |


## Links

[link text](https://google.com)

[link with title](https://google.com "hello bubble!")

Autoconverted link https://google.com

## Alert

> [!NOTE]  
> Highlights information that users should take into account, even when skimming.

> [!TIP]
> Optional information to help a user be more successful.

> [!IMPORTANT]  
> Crucial information necessary for users to succeed.

> [!WARNING]  
> Critical content demanding immediate user attention due to potential risks.

> [!CAUTION]
> Negative potential consequences of an action.

## Media embedding

### Image

![](./icon.png)

![Foo bar](./icon.png)

![image/png](./icon.png "image/png")

![32x32](./icon.png "@32x32")

![image/png 32x32](./icon.png "image/png @32x32")

### Video

![](./mov_bbb.mp4)

![Big Buck Bunny](./mov_bbb.mp4 "video/mp4")

![640x352](./mov_bbb.mp4 "video/mp4 @640x352")

### Audio

![](./horse.ogg)

![Horse](./horse.ogg "audio/ogg")

## Unsafe Extension

Katex code:

$$
c = \\pm\\sqrt{a^2 + b^2}
$$

$$
x = x^2
$$