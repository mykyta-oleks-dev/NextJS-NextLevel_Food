# Description

This is a React application for managing public events. Manage data about the event you like or browse the list of events that there are with caching and smart data fetching!

## Technologies used

-   JavaScript - a high-level, multi-paradigm programming language.

-   Node.JS - free, open-source, cross-platform JavaScript runtime environment.

-   npm - package manager for the JavaScript programming language maintained by npm, Inc., a subsidiary of GitHub.

-   React - a free and open-source front-end JavaScript library for building user interfaces.

-   Next.JS - "The React Framework for the Web".

-   SQLite - a free, light-weight and open-source relational database management system

## Installation

The project uses `npm` as the package manager.

```shell
$ npm install
```

## Running the project

Application requires database to be defined and populated, therefore before starting the application, run the script to prepare database

To run the application in development mode:

```shell
$ npm run dev:init_db
```

```shell
$ npm run dev
```

To build the project files:

```shell
$ npm run build
```

Built project can be started with:

```shell
$ npm start
```

Newly created meals are not able to display their images because of NextJS' caching. In order to fix it, migration to file hosting is needed.

## Features

-   Browse meals: Explore the meals published by the community.

-	Get details on individual meals: Navigate to the meal you are interested in and explore how to cook it yourself.

-   Share your own meal: Navigate to the page of sharing the meal and input information about the meal you want others to know
