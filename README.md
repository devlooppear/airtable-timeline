# Airtable Timeline Component

## Overview
This project implements a timeline visualization component that arranges events compactly in horizontal lanes, allowing overlapping items to share lanes efficiently. The timeline supports zooming in and out and inline editing of event names.

## What I Like About My Implementation
I led this challenge and proposed the approach with React functional components, MUI for styling, and a context provider to manage timeline state. It was a fun development experience exploring zoom functionality using CSS scale transforms and inline editing with controlled inputs. The compact lane assignment algorithm ensures a clean and space-efficient layout.

## What I Would Change If I Were to Do It Again
Given more than 4 hours, I would:

Implement drag-and-drop functionality to allow changing start and end dates interactively.

Improve the visual style, including an animated background for better polish.

Write comprehensive unit tests to verify key utility functions and interaction flows.

Provide multiple timeline layout options to support different user preferences.

Use Vite for faster builds and hot module replacement.

Rewrite the codebase in TypeScript for better type safety and maintainability.

## Design Decisions and Inspiration
To design the timeline, I referenced timeline layouts on Pinterest to gather ideas about spacing, labeling, and visual hierarchy. I chose to handle zoom by scaling the timeline container with CSS transforms for smooth performance and simple implementation. React Context was used to centralize timeline data, making inline editing seamless and persistent via localStorage.

## How I Would Test This If I Had More Time
I would set up Vitest, a fast test runner compatible with Jest APIs, to create unit tests for utility functions like date calculations and lane assignments. Interaction tests would ensure that zoom controls and inline editing behave as expected under various user actions.

## Setup and Running the Project
- Clone the repository

- Run `npm install` to install dependencies

- Run `npm start` to launch the development server and open the timeline in your default browser

The timeline renders sample data from src/timelineItems.js, stored persistently in localStorage.