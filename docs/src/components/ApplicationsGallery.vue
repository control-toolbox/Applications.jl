<script setup lang="ts">
// The applications as cards, by section, with a search box and a filter by tags. Same
// cards as the gallery of Tutorials.jl (classes `tuto-*` of style.css). Data in
// applications.ts. A card links to the site of its application, outside this one.
// `target="_self"` is needed: without a target, the router of VitePress takes a link to
// another site of control-toolbox.org for a page of this one, and shows its 404 page.
import { computed, reactive, ref } from 'vue'
import { withBase } from 'vitepress'
import { sections, type Application } from './applications'

const query = ref('')
const active = reactive(new Set<string>())
const missing = reactive<Record<string, boolean>>({})

const all: Application[] = sections.flatMap((s) => s.applications)
const counts = new Map<string, number>()
for (const a of all) for (const t of a.tags) counts.set(t, (counts.get(t) || 0) + 1)
const tags = [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)! || a.localeCompare(b))

function matches(a: Application): boolean {
  if (![...active].every((t) => a.tags.includes(t))) return false
  const q = query.value.trim().toLowerCase()
  return !q || [a.title, a.abbrev, a.summary, ...a.tags].some((s) => s.toLowerCase().includes(q))
}
const visible = computed(() =>
  sections
    .map((s) => ({ ...s, applications: s.applications.filter(matches) }))
    .filter((s) => s.applications.length > 0)
)
const count = computed(() => visible.value.reduce((n, s) => n + s.applications.length, 0))
const filtered = computed(() => active.size > 0 || query.value.trim() !== '')

function toggle(tag: string) {
  if (active.has(tag)) active.delete(tag)
  else active.add(tag)
}
function clear() {
  active.clear()
  query.value = ''
}
</script>

<template>
  <div>
    <div class="app-filter">
      <div class="app-filter-line">
        <input v-model="query" type="search" placeholder="Search the applications" aria-label="Search the applications" />
        <span class="app-count" aria-live="polite">{{ count }} application{{ count === 1 ? '' : 's' }}</span>
        <button v-if="filtered" type="button" class="app-clear" @click="clear">Clear</button>
      </div>
      <details class="app-tags">
        <summary>Filter by tag</summary>
        <div class="tuto-facts">
          <button
            v-for="tag in tags"
            :key="tag"
            type="button"
            class="tuto-fact app-tag"
            :class="{ 'app-tag--on': active.has(tag) }"
            :aria-pressed="active.has(tag)"
            @click="toggle(tag)"
          >{{ tag }} · {{ counts.get(tag) }}</button>
        </div>
      </details>
    </div>

    <p v-if="count === 0">No application matches.</p>

    <div v-for="section in visible" :key="section.title" class="tuto-section">
      <h3 class="tuto-section-title">{{ section.title }}</h3>
      <p class="tuto-section-blurb">{{ section.blurb }}</p>
      <div class="tuto-gallery">
        <a v-for="a in section.applications" :key="a.id" class="tuto-card" :href="a.url" target="_self">
          <div v-if="a.image && !missing[a.id]" class="tuto-card-thumb" :class="{ 'app-card-dark': a.dark }">
            <img
              :src="withBase(`/gallery/${a.image}`)"
              :alt="`A figure of the application ${a.title}`"
              loading="lazy"
              @error="missing[a.id] = true"
            />
          </div>
          <div v-else class="tuto-card-thumb app-card-abbrev" aria-hidden="true">{{ a.abbrev }}</div>
          <div class="tuto-card-body">
            <div class="tuto-card-title">{{ a.title }}</div>
            <p class="tuto-card-story">{{ a.summary }}</p>
            <div class="tuto-facts">
              <span v-for="tag in a.tags" :key="tag" class="tuto-fact">{{ tag }}</span>
            </div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>
