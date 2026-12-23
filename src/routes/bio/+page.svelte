<script>
import {
    Bird,
    BookUser,
    Camera,
    GitBranch,
    Mail,
    Star,
    TvMinimalPlay,
    UserRoundCheck,
    Zap,
} from "@lucide/svelte";
import MetallicText from "$lib/components/MetallicText.svelte";
import { setHeroWallpaper } from "$lib/utils/wallpaper";
import Contact from "./Contact.svelte";

$effect(() => {
    setHeroWallpaper();
});
</script>

<div id="hero" class="hero h-[50vh]">
    <div class="hero-overlay bg-black/70"></div>
    <div class="hero-content text-center text-neutral-content">
        <div class="max-w-lg">
            <a href="/">
                <h1 id="name" class="mb-4 text-5xl md:text-6xl">
                    <MetallicText>Neal Wang</MetallicText>
                </h1>
            </a>
            <p class="mb-2 font-bold md:text-xl">Aspiring Distributed Systems & Programming Languages Engineer</p>
            <p class="mb-2 md:text-xl">Microsoft | Amazon | SEL</p>
            <p class="mb-4 md:text-xl">Computer Science @ University of Washington</p>
            <div class="flex justify-center gap-4">
                <Contact href="mailto:me@nealwang.dev" tip="Email">
                    <Mail />
                </Contact>
                <Contact href="https://git.nealwang.dev" tip="Git">
                    <GitBranch />
                </Contact>
                <Contact href="https://youtube.com/@neowsl" tip="YouTube">
                    <TvMinimalPlay />
                </Contact>
                <Contact
                    href="https://www.linkedin.com/in/nealwang-sh"
                    tip="LinkedIn"
                >
                    <BookUser />
                </Contact>
                <Contact
                    href="https://x.com/nealwang_sh"
                    tip="X"
                >
                    <Bird />
                </Contact>
                <Contact
                    href="https://www.instagram.com/nealwang.sh"
                    tip="Instagram"
                >
                    <Camera />
                </Contact>
            </div>
        </div>
    </div>
</div>

<div class="flex justify-center bg-base-200">
    <div class="stats shadow">
        <div class="stat">
            <div class="stat-figure hidden text-secondary md:block">
                <UserRoundCheck />
            </div>
            <div class="stat-title">Subscribers</div>
            <div class="stat-value text-2xl sm:text-4xl">1.3K</div>
            <div class="stat-desc">@neowsl</div>
        </div>

        <div class="stat">
            <div class="stat-figure hidden text-secondary md:block">
                <Star />
            </div>
            <div class="stat-title">Git Stars</div>
            <div class="stat-value text-2xl sm:text-4xl">2</div>
            <div class="stat-desc">Thanks Mom!</div>
        </div>

        <div class="stat">
            <div class="stat-figure hidden text-secondary md:block">
                <Zap />
            </div>
            <div class="stat-title w-20 text-xs">Neovim Config</div>
            <div class="stat-value text-2xl sm:text-4xl">906</div>
            <div class="stat-desc">Lines of Code</div>
        </div>
    </div>
</div>

<div class="mt-16 flex flex-col items-center">
    <div class="w-full px-4 md:w-xl md:px-0">
        <h1
            class="mb-8 text-center font-rocket-rinder text-2xl text-violet-400"
        >
            Hello, I'm Neal! 🐬
        </h1>
        <div class="md:text-lg">
            <p class="mb-4">
                <strong>Interests:</strong> Distributed Systems, Database Internals,
                Programming Languages
            </p>
            <p>
                <strong>Languages:</strong> Go, TypeScript, C#, Java, Rust, C, C++,
                Python, Lua, Verilog, SQL, Haskell, Typst
            </p>
        </div>
    </div>
</div>

<style>
    #name {
        view-transition-name: name;
    }
</style>
