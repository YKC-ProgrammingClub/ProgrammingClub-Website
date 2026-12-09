// Shows the resource cards on the Resources page (src/pages/resources.html).
//
// This file needs src/data/resources.js to be loaded first, because that file
// creates the "starterResources" list used below.
//
// How it works:
//   1. The page has empty containers like <div data-resource-category="setup">.
//   2. For each container we pick the resources whose category matches.
//   3. We build one card for each resource and put the cards in the container.

// A resource is only usable if it has a title and a secure link (one starting with https://).
function isValidResource(resource) {
  if (!resource || !resource.title || !resource.url) return false;

  // typeof makes sure url is text before we call a text method like startsWith.
  return typeof resource.url === "string" && resource.url.startsWith("https://");
}

// Builds the "(opens in a new tab)" text that only screen readers announce.
function createNewTabHint() {
  const hint = document.createElement("span");
  hint.className = "visually-hidden";
  hint.textContent = " (opens in a new tab)";
  return hint;
}

// Builds the heading with the link, e.g. <h4><a href="...">Title</a></h4>.
// It is an h4 because each group of cards sits under an h3 subheading on the page.
function createResourceHeading(resource) {
  const heading = document.createElement("h4");
  const link = document.createElement("a");

  link.href = resource.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = resource.title;
  link.appendChild(createNewTabHint());

  heading.appendChild(link);
  return heading;
}

// Builds the small label (for example "Documentation") shown above the title.
function createTypeBadge(typeText) {
  const tagList = document.createElement("div");
  tagList.className = "tag-list";

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = typeText;

  tagList.appendChild(badge);
  return tagList;
}

// Builds a complete card (an <article>) for one resource.
function createResourceCard(resource) {
  const card = document.createElement("article");
  card.className = "card";

  if (resource.type) {
    card.appendChild(createTypeBadge(resource.type));
  }

  card.appendChild(createResourceHeading(resource));

  if (resource.description) {
    const description = document.createElement("p");
    description.textContent = resource.description;
    card.appendChild(description);
  }

  return card;
}

// Fills one container with cards. Shows a friendly message if there is nothing to show.
function renderResourceCards(container, resourceList) {
  // If the container is missing from the page, do nothing instead of crashing.
  if (!container) return;

  // Remove anything already inside (for example the "no JavaScript" notice).
  container.textContent = "";

  if (resourceList.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No resources are available in this section yet.";
    container.appendChild(message);
    return;
  }

  resourceList.forEach((resource) => {
    container.appendChild(createResourceCard(resource));
  });
}

// Returns the usable resources from src/data/resources.js.
// Returns an empty list if the data is missing or broken, and skips invalid entries.
function getResourceList() {
  // typeof is the safe way to ask "does this variable exist?" without causing an error.
  if (typeof starterResources === "undefined" || !Array.isArray(starterResources)) {
    console.warn("Resource data not found. Is src/data/resources.js loaded before this script?");
    return [];
  }

  const validResources = [];
  starterResources.forEach((resource) => {
    if (isValidResource(resource)) {
      validResources.push(resource);
    } else {
      console.warn("Skipped a resource that needs a title and a url starting with https://:", resource);
    }
  });
  return validResources;
}

// Warns about resources whose category has no matching container on the page.
// Without this, a typo in a category would make the resource disappear silently.
function warnAboutUnknownCategories(resourceList, containers) {
  const knownCategories = [];
  containers.forEach((container) => {
    knownCategories.push(container.dataset.resourceCategory);
  });

  resourceList.forEach((resource) => {
    if (!knownCategories.includes(resource.category)) {
      console.warn(
        `Resource "${resource.title}" has the unknown category "${resource.category}" and will not be shown. ` +
        `Known categories: ${knownCategories.join(", ")}`
      );
    }
  });
}

// Finds every container on the page and fills it with the matching resources.
function showResources() {
  const containers = document.querySelectorAll("[data-resource-category]");

  // No containers means this page has nowhere to show resources, so there is nothing to do.
  if (containers.length === 0) return;

  const resourceList = getResourceList();
  warnAboutUnknownCategories(resourceList, containers);

  containers.forEach((container) => {
    const category = container.dataset.resourceCategory;
    const matchingResources = resourceList.filter((resource) => resource.category === category);
    renderResourceCards(container, matchingResources);
  });
}

showResources();
