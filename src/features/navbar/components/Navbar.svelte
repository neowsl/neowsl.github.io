<script>
import { GitBranch, Menu, X } from "@lucide/svelte";
import { slide } from "svelte/transition";

let menuOpen = $state(false);

const toggleMenu = () => {
    menuOpen = !menuOpen;
};

const closeMenu = () => {
    menuOpen = false;
};

let scrolled = $state(false);

$effect(() => {
    const updateScroll = () => {
        scrolled = window.scrollY > 100;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
        window.removeEventListener("scroll", updateScroll);
    };
});
</script>

<nav
    id="navbar"
    class={`sticky top-0 z-50 flex h-16 items-center transition-colors ${scrolled ? "bg-base-100" : "bg-base-200"} px-4`}
>
    <a class="font-rocket-rinder text-xl text-accent" href="/">
        Neal Wang
    </a>

    <div
        class="absolute left-1/2 hidden -translate-x-1/2 text-center font-cascadia-code md:block"
    >
        <a class="link link-accent link-hover" href="/bio">main</a>
        <span> :: </span>
        <a class="link link-accent link-hover" href="/experience">
            Experience
        </a>
        <span> -> </span>
        <a class="link link-accent link-hover" href="/event">Events</a>
        <span> -> </span>
        <a class="link link-accent link-hover" href="/library">Library</a>
        <span> -> </span>
        <a class="link link-accent link-hover" href="/art" target="_blank">
            Creative
        </a>
        <span> -> </span>
        <a class="link link-accent link-hover" href="/uses">Uses</a>
        <span class="text-primary">()</span>
    </div>

    <div class="flex-1"></div>

    <div class="tooltip tooltip-left" data-tip="Git repo">
        <a href="https://git.nealwang.dev/neo/nealwang.dev" target="_blank">
            <GitBranch />
        </a>
    </div>

    <div class="flex md:hidden">
        <div class="w-4"></div>
        <button class="hover:cursor-pointer" onclick={toggleMenu}>
            {#if !menuOpen}
                <Menu />
            {:else}
                <X />
            {/if}
        </button>
    </div>

    {#if menuOpen}
        <ul
            transition:slide
            class="absolute top-16 left-0 z-50 flex w-full flex-col items-center gap-4 bg-base-100 p-4 shadow-lg md:hidden"
        >
            <li><a href="/" onclick={closeMenu}>Synthwave</a></li>
            <li><a href="/bio" onclick={closeMenu}>Bio</a></li>
            <li><a href="/experience" onclick={closeMenu}>Experience</a></li>
            <li><a href="/event" onclick={closeMenu}>Events</a></li>
            <li><a href="/library" onclick={closeMenu}>Library</a></li>
            <li><a href="/art" onclick={closeMenu}>Creative</a></li>
            <li><a href="/uses" onclick={closeMenu}>Uses</a></li>
        </ul>
    {/if}
</nav>

<style>
    #navbar {
        view-transition-name: navbar;
    }
</style>
