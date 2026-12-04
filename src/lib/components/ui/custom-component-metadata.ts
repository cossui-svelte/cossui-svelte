// This file contains extra meta-data, to add into the registry
// it is edited manually

import type { RegistryUIEntry } from '#lib/registry/generated-registry-components.js';

export const custom_components_metadata: Record<string, Partial<RegistryUIEntry>> = {
  accordion: {
    description: 'A set of collapsible panels with headings and content.',
    category: 'ui'
  },
  alert: {
    description: 'A callout for displaying important information.',
    category: 'ui'
  },
  'alert-dialog': {
    description: 'A dialog that requires user response to proceed.',
    category: 'ui'
  },
  autocomplete: {
    description: 'An input that suggests options as you type.',
    category: 'ui'
  },
  'aspect-ratio': {
    description: 'Displays content within a desired ratio.',
    category: 'bits-ui',
    isnew: true
  },
  carousel: {
    description: 'A carousel with motion and swipe built using Embla.',
    category: 'extra',
    isnew: true
  },
  avatar: {
    description: 'An image element with a fallback for representing the user.',
    category: 'ui'
  },
  badge: {
    description: 'A badge or a component that looks like a badge.',
    category: 'ui'
  },
  banner: {
    description: 'A callout to show site-wide information.',
    category: 'extra'
  },
  breadcrumb: {
    description: 'Displays the path to the current resource using a hierarchy of links.',
    category: 'ui'
  },
  button: {
    description: 'A button or a component that looks like a button.',
    category: 'ui'
  },
  calendar: {
    description: 'A date picker component with range and multi-select support.',
    category: 'ui'
  },
  chat: {
    description:
      'Building blocks for chat UIs: messages, bubbles, reactions, replies, typing indicator and scroll handling.',
    category: 'ui',
    isnew: true
  },
  card: {
    description: 'A content container for grouping related information.',
    category: 'ui'
  },
  chart: {
    description: 'A chart component for visualizing data in various formats.',
    category: 'shadcn-ui',
    isnew: true
  },
  checkbox: {
    description: 'A control allowing the user to toggle between checked and not checked.',
    category: 'ui'
  },
  'checkbox-group': {
    description: 'Provides shared state to a series of checkboxes.',
    category: 'ui'
  },
  collapsible: {
    description: 'A collapsible panel controlled by a button trigger.',
    category: 'ui'
  },
  colorpicker: {
    description: 'A specialized dropdown for selecting colors.',
    category: 'extra',
    isnew: true
  },
  combobox: {
    description: 'An input combined with a list of predefined items to select.',
    category: 'ui'
  },
  command: {
    description:
      'A command palette component built with Dialog and Autocomplete for searching and executing commands.',
    category: 'ui'
  },
  'context-menu': {
    description: 'A menu that opens on right-click, providing contextual actions.',
    category: 'ui'
  },
  cropper: {
    description: 'A component for cropping images with a resizable and movable selection area.',
    category: 'origin-ui',
    isnew: true
  },
  composer: {
    description:
      'A composable chat composer with @mentions, slash actions, token chips and adaptive layouts.',
    category: 'ui',
    isnew: true
  },
  'date-picker': {
    description: 'A date picker component built with Calendar and Popover.',
    category: 'ui',
    // composition pattern: no code of its own, installs the pieces it is built from
    registryDependencies: ['calendar', 'popover']
  },
  dialog: {
    description: 'A popup that opens on top of the entire page.',
    category: 'ui'
  },
  drawer: {
    description:
      'A panel that slides in from the edge of the screen with swipe gestures, snap points, and nested drawer support.',
    category: 'ui'
  },
  empty: {
    description: 'A container for displaying empty state information.',
    category: 'ui'
  },
  field: {
    description: 'A component that provides labelling and validation for form controls.',
    category: 'ui'
  },
  fieldset: {
    description: 'A native fieldset element with a legend.',
    category: 'ui'
  },
  'file-upload': {
    description: 'A component for uploading files with drag-and-drop support.',
    category: 'origin-ui',
    isnew: true,
    // composition pattern: no code of its own, installs the hook it is built on
    registryDependencies: ['use-file-upload']
  },
  form: {
    description: 'A form wrapper component that simplifies validation and submission.',
    category: 'ui'
  },
  frame: {
    description: 'A framed container for grouping related information.',
    category: 'ui'
  },
  group: {
    description: 'A component for visually grouping a series of controls.',
    category: 'ui'
  },
  'link-preview': {
    description: 'A popup that appears when an element is hovered, showing preview information.',
    category: 'bits-ui'
  },
  input: {
    description: 'A native input element.',
    category: 'ui'
  },
  'input-group': {
    description:
      'A flexible component for grouping inputs with addons, buttons, and other elements.',
    category: 'ui'
  },
  kbd: {
    description: 'A component for displaying keyboard keys and shortcuts.',
    category: 'ui'
  },
  label: {
    description: 'Renders an accessible label associated with controls.',
    category: 'ui'
  },
  map: {
    description:
      'An interactive map with markers, popups, tooltips, and routes, powered by MapLibre GL.',
    category: 'extra',
    isnew: true
  },
  menu: {
    description: 'A list of actions in a dropdown, enhanced with keyboard navigation.',
    category: 'ui'
  },
  meter: {
    description: 'A graphical display of a numeric value within a range.',
    category: 'ui'
  },
  'number-field': {
    description: 'A numeric input element with increment and decrement buttons, and a scrub area.',
    category: 'ui'
  },
  'otp-field': {
    description: 'A segmented input for one-time passwords and verification codes.',
    category: 'ui'
  },
  pagination: {
    description: 'A pagination with page navigation, next and previous links.',
    category: 'ui'
  },
  'places-autocomplete': {
    description: 'An address or place validation autocomplete using GoogleAPI',
    category: 'extra',
    isnew: true
  },
  popover: {
    description: 'An accessible popup anchored to a button.',
    category: 'ui'
  },
  'preview-card': {
    description:
      'A popup that appears when a link is hovered, showing a preview for sighted users.',
    category: 'ui'
  },
  progress: {
    description: 'Displays the status of a task that takes a long time.',
    category: 'ui'
  },
  questionnaire: {
    description:
      'A multi-step questionnaire with single-choice, multiple-choice, freeform, and skippable questions.',
    category: 'extra',
    isnew: true
  },
  'radio-group': {
    description:
      'A set of checkable buttons where no more than one of the buttons can be checked at a time.',
    category: 'ui'
  },
  'rich-editor': {
    description: 'A rich text editor component with formatting options.',
    category: 'extra',
    istodo: false,
    isnew: true
  },
  'scroll-area': {
    description: 'A native scroll container with custom scrollbars.',
    category: 'ui'
  },
  stepper: {
    description: 'A component for displaying a series of steps in a process.',
    category: 'origin-ui',
    isnew: true
  },
  select: {
    description: 'A common form component for choosing a predefined value in a dropdown menu.',
    category: 'ui'
  },
  separator: {
    description: 'A separator element accessible to screen readers.',
    category: 'ui'
  },
  sidebar: {
    description:
      'A sidebar that can be toggled open and closed, providing navigation or additional content.',
    category: 'shadcn-ui',
    isnew: true
  },
  'segmented-control': {
    description:
      'A visual pattern for presenting related choices, navigation destinations, filters, or content views.',
    category: 'ui',
    isnew: true
  },
  sheet: {
    description: 'A flyout that opens from the side of the screen, based on the dialog component.',
    category: 'ui'
  },
  skeleton: {
    description: 'A loading state skeleton for your components.',
    category: 'ui'
  },
  slider: {
    description: 'An input where the user selects a value from within a given range.',
    category: 'ui'
  },
  spinner: {
    description: 'An indicator that can be used to show a loading state.',
    category: 'ui'
  },
  'split-pane': {
    description: 'A component to layout resizable panels with a draggable divider.',
    category: 'extra',
    istodo: true
  },
  starrating: {
    description: 'A control for selecting or displaying a rating using stars.',
    category: 'ui',
    isnew: true
  },
  switch: {
    description: 'A control that indicates whether a setting is on or off.',
    category: 'ui'
  },
  table: {
    description: 'A simple table component for displaying tabular data.',
    category: 'ui'
  },
  tabs: {
    description: 'A component for toggling between related panels on the same page.',
    category: 'ui'
  },
  textarea: {
    description: 'A native textarea element for multi-line text input.',
    category: 'ui'
  },
  timeline: {
    description: 'A component for displaying a series of events in chronological order.',
    category: 'origin-ui',
    isnew: true
  },
  toast: {
    description: 'A temporary notification that appears on screen to inform users.',
    category: 'ui'
  },
  toggle: {
    description: 'A two-state button that can be toggled on or off.',
    category: 'ui'
  },
  'toggle-group': {
    description: 'Provides a shared state to a series of toggle buttons.',
    category: 'ui'
  },
  toolbar: {
    description: 'A container for grouping a set of buttons and controls.',
    category: 'ui'
  },
  tooltip: {
    description:
      'A popup that appears when an element is hovered or focused, showing a hint for sighted users.',
    category: 'ui'
  },
  tree: {
    description: 'A component for displaying a hierarchical tree of items.',
    category: 'origin-ui',
    isnew: true
  }
};
