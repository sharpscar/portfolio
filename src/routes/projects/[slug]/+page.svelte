<script>
    /** @type {import('./$types').PageData} */
    export let data;
</script>

<style>
    .project-detail-container {
        max-width: 960px;
        margin: 2rem auto;
        padding: 2rem;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
        color: #333;
    }
    .back-link {
        text-decoration: none;
        color: #007bff;
        margin-bottom: 2rem;
        display: inline-block;
    }
    h1 {
        font-size: 3rem;
        margin-bottom: 1rem;
        border-bottom: 3px solid #f0f0f0;
        padding-bottom: 1rem;
    }
    .summary {
        margin-top: 1rem;
        font-size: 1.2rem;
        line-height: 1.6;
        color: #555;
        margin-bottom: 3rem;
    }
    .section {
        margin-top: 3.5rem;
    }
    .section h2 {
        font-size: 2rem;
        margin-bottom: 1.5rem;
        border-bottom: 2px solid #f0f0f0;
        padding-bottom: 0.5rem;
    }
    .tech-stack ul {
        list-style: none;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 0.8rem;
    }
    .tech-stack li {
        background-color: #eef2f7;
        color: #334155;
        padding: 0.5rem 1rem;
        border-radius: 9999px;
        font-size: 0.9rem;
        font-weight: 500;
    }
    .key-features .feature {
        margin-bottom: 1.5rem;
    }
    .key-features h3 {
        font-size: 1.25rem;
        margin-bottom: 0.5rem;
    }
    .gallery-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
        margin-top: 1.5rem;
    }
    .gallery-grid img {
        width: 100%;
        height: auto;
        border-radius: 8px;
        border: 1px solid #ddd;
        transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    }
    .gallery-grid img:hover {
        transform: scale(1.05);
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }
</style>

<div class="project-detail-container">
    <a href="/#projects" class="back-link">&larr; Back to Projects</a>
    
    <h1>{data.title}</h1>
    
    <p class="summary">{data.summary}</p>

    <div class="section">
        <h2>상세 설명</h2>
        <p>{data.description}</p>
    </div>

    {#if data.mainDiagram}
    <div class="section">
        <h2>{data.mainDiagram.title}</h2>
        <img src={data.mainDiagram.src} alt="{data.title} Diagram" style="max-width: 100%; border: 1px solid #ddd; border-radius: 8px; margin-top: 1rem;" />
    </div>
    {/if}

    <div class="section key-features">
        <h2>주요 기능</h2>
        {#each data.keyFeatures as feature}
            <div class="feature">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
            </div>
        {/each}
    </div>

    <div class="section tech-stack">
        <h2>사용 기술</h2>
        <ul>
            {#each data.techStack as tech}
                <li>{tech}</li>
            {/each}
        </ul>
    </div>

    <div class="section">
        <h2>갤러리</h2>
        <div class="gallery-grid">
            {#each data.gallery as imageSrc}
                <img src={imageSrc} alt="Gallery image for {data.title}" />
            {/each}
        </div>
    </div>
</div>