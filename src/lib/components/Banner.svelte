<script lang="ts">
import { setHeroWallpaper } from "$lib/utils/wallpaper";
import MetallicText from "./MetallicText.svelte";

interface Props {
    title: string;
    smallerText?: boolean;
}

const { title, smallerText = false }: Props = $props();

$effect(() => {
    setHeroWallpaper();
});
</script>

<div
    id="hero"
    class="hero h-64"
>
    <div class="hero-overlay bg-black/70"></div>
    <div class="hero-content text-center text-neutral-content">
        <div class="max-w-md">
            <a href="/">
                <h1
                    id="name"
                    class={`mb-4 ${smallerText ? "text-4xl" : "text-5xl"} md:text-6xl`}
                >
                    <MetallicText>{title}</MetallicText>
                </h1>
            </a>
        </div>
    </div>
</div>

<style>
    #name {
        view-transition-name: name;
    }
</style>
