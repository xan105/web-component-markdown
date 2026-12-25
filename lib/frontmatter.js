/*
Copyright (c) Anthony Beaumont
This source code is licensed under the MIT License
found in the LICENSE file in the root directory of this source tree.
*/

import { load as yaml } from "js-yaml";
import { parse as toml } from "toml";

export function parseFrontMatter(content) {

  const format = [
    {         
      pattern: /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/,       // ---
      parse: (str) => yaml(str, { json: true })
    },
    { 
      pattern: /^\+\+\+[ \t]*\r?\n([\s\S]*?)\r?\n\+\+\+[ \t]*(?:\r?\n|$)/, // +++
      parse: (str) => toml(str)
    }
  ];

  const result = Object.create(null);
  result.metadata = null;
  
  for (const { pattern, parse } of format) {
    const match = content.match(pattern);
    if (match) {
      result.body     = content.slice(match[0].length);
      result.metadata = parse(match[1]) ?? {};
      break;
    }
  }
   
  if (result.body === undefined) result.body = content;
  return result;
}