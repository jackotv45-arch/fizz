import React from "react";

// The original server-rendered markup is retained so the original animations
// can hydrate against the same elements and layout.
export default function FizzExperience({ page }) {
  return <div {...page.attrs} dangerouslySetInnerHTML={{ __html: page.markup }} />;
}
