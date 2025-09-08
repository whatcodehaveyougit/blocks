/**
 * Usage Examples for Header Component
 * 
 * This file shows different ways to use the header component
 */

import React from 'react';
import { HeaderComponent, HeaderPreview } from './header-template';
import './header-styles.scss';

// Example 1: Basic Usage
export const BasicHeaderExample = () => {
  return (
    <div>
      <HeaderComponent />
    </div>
  );
};

// Example 2: With Custom Styling
export const CustomStyledHeaderExample = () => {
  const customStyle = {
    height: '80vh',
    minHeight: '500px'
  };

  return (
    <div>
      <HeaderComponent 
        className="custom-height-header"
        style={customStyle}
      />
    </div>
  );
};

// Example 3: Editor Preview
export const EditorPreviewExample = () => {
  return (
    <div>
      <HeaderPreview />
    </div>
  );
};

// Example 4: In a Block Editor Context
export const BlockEditorExample = () => {
  return (
    <div className="block-editor-wrapper">
      <h3>Header Block Preview</h3>
      <HeaderPreview />
      <p>This is how the header will appear on the frontend.</p>
    </div>
  );
};

// Example 5: With Additional Content
export const HeaderWithContentExample = () => {
  return (
    <div>
      <HeaderComponent />
      <main className="main-content">
        <h1>Welcome to Our Site</h1>
        <p>This content appears below the header.</p>
      </main>
    </div>
  );
};

export default {
  BasicHeaderExample,
  CustomStyledHeaderExample,
  EditorPreviewExample,
  BlockEditorExample,
  HeaderWithContentExample
};
