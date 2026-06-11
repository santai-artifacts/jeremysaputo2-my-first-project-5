const blogPosts = [
  {
    id: 1,
    title: "Getting Started with Web Performance Optimization",
    date: "June 10, 2026",
    excerpt: "Learn the essential techniques to make your web applications faster and more efficient...",
    content: `
      <div class="article-header">
        <h1>Getting Started with Web Performance Optimization</h1>
        <div class="article-meta">Published on June 10, 2026 • 5 min read</div>
      </div>
      <p>Web performance is crucial for user experience and SEO. In this post, we'll explore the fundamental techniques that can significantly improve your application's speed.</p>

      <h2 style="margin-top: 2rem; margin-bottom: 1rem; color: #1f2937;">Key Performance Metrics</h2>
      <p>Understanding Core Web Vitals is essential for modern web development. The three main metrics are:</p>
      <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
        <li><strong>Largest Contentful Paint (LCP):</strong> Measures loading performance</li>
        <li><strong>First Input Delay (FID):</strong> Measures interactivity</li>
        <li><strong>Cumulative Layout Shift (CLS):</strong> Measures visual stability</li>
      </ul>

      <h2 style="margin-top: 2rem; margin-bottom: 1rem; color: #1f2937;">Optimization Strategies</h2>
      <p>1. <strong>Code Splitting:</strong> Break your JavaScript into smaller chunks that load on-demand.</p>
      <p>2. <strong>Image Optimization:</strong> Use modern formats like WebP and serve appropriately sized images.</p>
      <p>3. <strong>Caching:</strong> Implement strategic caching at various levels of your application.</p>
      <p>4. <strong>Lazy Loading:</strong> Defer loading of non-critical resources until they're needed.</p>

      <p style="margin-top: 2rem;">By implementing these strategies, you can create faster, more responsive applications that users will love to interact with.</p>
    `
  },
  {
    id: 2,
    title: "Building Accessible Web Applications",
    date: "June 5, 2026",
    excerpt: "Discover best practices for creating inclusive web experiences that work for everyone...",
    content: `
      <div class="article-header">
        <h1>Building Accessible Web Applications</h1>
        <div class="article-meta">Published on June 5, 2026 • 7 min read</div>
      </div>
      <p>Accessibility isn't just a nice-to-have—it's a fundamental responsibility. When we build accessible applications, we create better experiences for everyone.</p>

      <h2 style="margin-top: 2rem; margin-bottom: 1rem; color: #1f2937;">Why Accessibility Matters</h2>
      <p>Over 1 billion people worldwide have disabilities. By making your applications accessible, you're not just doing the right thing ethically—you're also expanding your potential user base.</p>

      <h2 style="margin-top: 2rem; margin-bottom: 1rem; color: #1f2937;">Key Accessibility Principles (WCAG)</h2>
      <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
        <li><strong>Perceivable:</strong> Information must be presented in ways people can perceive</li>
        <li><strong>Operable:</strong> Users must be able to navigate and interact with your site</li>
        <li><strong>Understandable:</strong> Content and operations must be clear and intuitive</li>
        <li><strong>Robust:</strong> Content must work across different devices and assistive technologies</li>
      </ul>

      <h2 style="margin-top: 2rem; margin-bottom: 1rem; color: #1f2937;">Practical Tips</h2>
      <p>Use semantic HTML, provide alt text for images, ensure sufficient color contrast, implement keyboard navigation, and test with real users with disabilities. Small changes can have a huge impact.</p>
    `
  },
  {
    id: 3,
    title: "Modern CSS Layout Techniques",
    date: "May 28, 2026",
    excerpt: "Explore CSS Grid, Flexbox, and container queries for creating flexible layouts...",
    content: `
      <div class="article-header">
        <h1>Modern CSS Layout Techniques</h1>
        <div class="article-meta">Published on May 28, 2026 • 6 min read</div>
      </div>
      <p>CSS has evolved dramatically over the past few years, giving us powerful tools for creating responsive, flexible layouts without JavaScript hacks.</p>

      <h2 style="margin-top: 2rem; margin-bottom: 1rem; color: #1f2937;">Flexbox vs Grid</h2>
      <p>Flexbox is great for one-dimensional layouts and component-level design. CSS Grid excels at two-dimensional layouts and page structure. They complement each other perfectly.</p>

      <h2 style="margin-top: 2rem; margin-bottom: 1rem; color: #1f2937;">Container Queries</h2>
      <p>Container queries allow components to respond to their container's size rather than the viewport. This enables truly modular, reusable components that adapt to any context.</p>

      <h2 style="margin-top: 2rem; margin-bottom: 1rem; color: #1f2937;">Best Practices</h2>
      <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
        <li>Start with mobile-first design</li>
        <li>Use modern layout tools as enhancements</li>
        <li>Progressive enhancement ensures broad browser support</li>
        <li>Test across different screen sizes and browsers</li>
      </ul>
    `
  }
];

function showPage(pageName) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.add('hidden');
  });

  // Remove active class from all nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });

  // Show selected page
  const selectedPage = document.getElementById(pageName);
  if (selectedPage) {
    selectedPage.classList.remove('hidden');
  }

  // Add active class to clicked nav link
  if (event && event.target) {
    event.target.classList.add('active');
  }

  // Render blog list if showing blog page
  if (pageName === 'blog') {
    renderBlogList();
  }

  window.scrollTo(0, 0);
}

function renderBlogList() {
  const blogList = document.getElementById('blog-list');
  if (!blogList) return;

  blogList.innerHTML = blogPosts.map(post => `
    <div class="blog-item" onclick="showArticle(${post.id})">
      <div class="blog-date">${post.date}</div>
      <h3>${post.title}</h3>
      <p class="blog-excerpt">${post.excerpt}</p>
      <a class="read-more">Read More →</a>
    </div>
  `).join('');
}

function showArticle(postId) {
  const post = blogPosts.find(p => p.id === postId);
  if (post) {
    const articleContent = document.getElementById('article-content');
    if (articleContent) {
      articleContent.innerHTML = post.content;
    }

    document.querySelectorAll('.page').forEach(page => {
      page.classList.add('hidden');
    });

    const articlePage = document.getElementById('article');
    if (articlePage) {
      articlePage.classList.remove('hidden');
    }

    window.scrollTo(0, 0);
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  // Show home page by default
  const homePage = document.getElementById('home');
  if (homePage) {
    homePage.classList.remove('hidden');
  }

  // Set initial active nav link
  const homeLink = document.querySelector('a.nav-link');
  if (homeLink) {
    homeLink.classList.add('active');
  }
});
