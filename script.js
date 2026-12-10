
'use strict';

const $=id=>document.getElementById(id), screen=$('screen');

const photos=Array.from({length:9},(_,i)=>`assets/photo${i+1}.jpg`);

// Original high-resolution image assets
const images={
    avatar:'assets/avatar.jpg',
    feed:'assets/feed.jpg',
    feedAuthor:'assets/feed-author.jpg',
    storyMaya:'assets/story-maya.jpg',
    storyAlex:'assets/story-alex-avatar.jpg',
    storySofia:'assets/story-sofia-avatar.jpg',
    garden:'assets/profile-garden-blooms.jpg',
    coffee:'assets/profile-morning-coffee.jpg',
    sunset:'assets/profile-ocean-sunset.jpg',
    gardeningVideo:'assets/profile-video-gardening.jpg',
    beachVideo:'assets/video-beach-sunset.jpg',
    foggyBeachVideo:'assets/video-foggy-beach.jpg',
    denim:'assets/marketplace-denim.jpg',
    mug:'assets/marketplace-mug.jpg',
    headphones:'assets/marketplace-headphones.jpg',
    plant:'assets/marketplace-plant.jpg',
    alert1:'assets/alert1.jpg',
    alert2:'assets/alert2.jpg',
    alert3:'assets/alert3.jpg',
    alert4:'assets/alert4.jpg'
};

const defaults={
    name:'Maya Chen',
    bio:'Enjoying family, gardening, and walks by the ocean.',
    location:'Big Sur, California',
    show:false
};

function load(key,fallback){
    try{
        return JSON.parse(localStorage.getItem(key))??fallback
    }catch{
        return fallback
    }
}

let profile=load('pear-profile',defaults),
    posts=load('pear-posts',[]),
    selected=new Set(),
    page='home',
    tab='Posts';

    let searchQuery = '';
    let selectedAccount = null;

    let currentStory = 0;
let viewedStories = new Set(
    load('pear-viewed-stories', [])
);

// Mock stories using existing image assets
function getStories() {
    return [
        {
            id: 'maya',
            name: profile.name,
            src: images.avatar,
            photo: images.storyMaya,
            caption: 'Enjoying the little things in life.',
            alt: 'A moment from Maya’s day'
        },
        {
            id: 'alex',
            name: 'Alex Morgan',
            src: images.storyAlex,
            photo: images.sunset,
            caption: 'Beautiful evening by the ocean.',
            alt: 'Sunset by the ocean'
        },
        {
            id: 'sofia',
            name: 'Sofia Park',
            src: images.storySofia,
            photo: images.garden,
            caption: 'Enjoying some time in the garden.',
            alt: 'Flowers in a garden'
        }
    ];
}

// Open a story and save its viewed status
function openStory(index) {
    const stories = getStories();

    if (index < 0 || index >= stories.length) return;

    currentStory = index;

    viewedStories.add(stories[index].id);

    persist('pear-viewed-stories', [...viewedStories]);

    go('story');
}

const esc=s=>String(s).replace(/[&<>"']/g,c=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
}[c]));

function persist(key,value){
    try{
        localStorage.setItem(key,JSON.stringify(value));
        return true
    }catch{
        $('announcement').textContent=
            'Changes are available for this session only.';
        return false
    }
}

function avatar(src=images.avatar){
    return `<img class="avatar" src="${src}" alt="Profile picture">`
}

function person(
    name=profile.name,
    src=images.avatar,
    subtitle=profile.show?profile.location:'Facbook demo'
){
    return `
        <div class="person">
            ${avatar(src)}
            <div>
                <strong>${esc(name)}</strong>
                <div class="muted">${esc(subtitle)}</div>
            </div>
        </div>
    `
}

function go(next){
    page=next;
    render();
    screen.focus();
    window.scrollTo(0,0)
}

function feedback(message){
    $('successText').textContent=message;
    $('announcement').textContent=message;
    $('success').showModal()
}

function render(){
    const header=$('headerAction'),
        inProfile=['profile','edit','share','alerts','settings'].includes(page);

    const headerCreate=$('headerCreate');

    headerCreate.dataset.go=inProfile?'settings':'create';

    headerCreate.setAttribute(
        'aria-label',
        inProfile?'Settings':'Create'
    );

    headerCreate.innerHTML=`
        <span class="header-tool-icon" aria-hidden="true">
            ${inProfile?`
                <svg width="24" height="24"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="2"
                     stroke-linecap="round"
                     stroke-linejoin="round">
                    <path d="M12 2l2 3 3-.5 1.5 2.6
                             -1 2.9 2.5 2-1 3-3 .5
                             -1.5 2.6.5 3H10l-.5-3
                             -2.6-1.5-3 .5-1.5-2.6
                             2-2.5-1-3L6 6l3 .5z"/>
                    <circle cx="12" cy="12" r="3"/>
                </svg>
            `:'+'}
        </span>

        <span class="header-tool-label">
            ${inProfile?'Settings':'Create'}
        </span>
    `;

    header.dataset.go=inProfile?'alerts':'messages';
    header.innerHTML=`
    <span class="header-tool-icon" aria-hidden="true">
        ${inProfile?'🔔':`
            <svg width="24" height="24" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5
                         9 9 0 0 1-4-.9L3 21l1.9-5.5
                         a9 9 0 0 1-.9-4A8.5 8.5 0 0 1
                         12.5 3h.5a8.5 8.5 0 0 1 8 8v.5z"/>
                <circle cx="8" cy="12" r="0.7" fill="currentColor"/>
                <circle cx="12" cy="12" r="0.7" fill="currentColor"/>
                <circle cx="16" cy="12" r="0.7" fill="currentColor"/>
            </svg>
        `}
    </span>

    <span class="header-tool-label">
        ${inProfile?'Alerts':'Messages'}
    </span>
    `;

    header.setAttribute(
        'aria-label',
        inProfile?'Alerts':'Messages'
    );

    const activePage = page === 'account'
        ? 'search'
        : ['edit','share','alerts','settings'].includes(page)
        ? 'profile'
        : ['create','picture','messages','story'].includes(page)
        ? 'home'
        : page;

    document.querySelectorAll('nav button').forEach(b=>{
        b.classList.toggle('active',b.dataset.go===activePage);

        if(b.dataset.go===activePage)
            b.setAttribute('aria-current','page');
        else
            b.removeAttribute('aria-current')
    });

    const back='<button data-go="profile">← Back to profile</button>';

    // Home screen
    if(page==='home'){
        const stories = getStories();

        screen.innerHTML=`
            <strong>Stories</strong>

            <div class="stories">
                ${stories.map((s, i) => `
                    <button
                        class="story story-button
                            ${viewedStories.has(s.id) ? 'viewed' : ''}"
                        data-story="${i}"
                        aria-label="View ${esc(s.name)}'s story,
                            ${viewedStories.has(s.id) ? 'viewed' : 'new'}">

                        ${avatar(s.src)}

                        <span class="story-name">
                            ${esc(s.name)}
                        </span>

                        <span class="story-status">
                            ${viewedStories.has(s.id)
                                ? '✓ Viewed'
                                : 'New story'}
                        </span>
                    </button>
                `).join('')}
            </div>

            ${posts.map(p=>`
                <article class="post">
                    ${person()}
                    <p>Just now · Public (demo)</p>

                    ${p.map(i=>`
                        <img class="media"
                            src="${photos[i]}"
                            alt="Published gallery photo ${i+1}">
                    `).join('')}
                </article>
            `).join('')}

            <article class="post">
                ${person('Jenny Chen',images.feedAuthor,'Facbook demo')}

                <p>
                    A little ocean air, a few good friends.
                    More afternoons like this, please.
                </p>

                <img class="media"
                    src="${images.feed}"
                    alt="Coastal gathering">

                <p class="muted">♡ Like · Comment · Share</p>
            </article>
        `;
    }


    // Functional story viewer
    else if(page === 'story') {
        const stories = getStories();
        const story = stories[currentStory];

        screen.innerHTML = `
            <div class="story-toolbar">
                <h1>Stories</h1>

                <button data-go="home">
                    ✕ Close
                </button>
            </div>

            <p class="story-progress" role="status">
                Story ${currentStory + 1} of ${stories.length}
            </p>

            <div class="story-progress-track"
                aria-hidden="true">

                ${stories.map((s, i) => `
                    <span class="
                        ${i <= currentStory ? 'filled' : ''}
                    "></span>
                `).join('')}
            </div>

            <section class="story-viewer">

                ${person(
                    story.name,
                    story.src,
                    'Facbook Story'
                )}

                <img class="story-photo"
                    src="${story.photo}"
                    alt="${esc(story.alt)}">

                <p class="story-caption">
                    ${esc(story.caption)}
                </p>

            </section>

            <div class="actions story-controls">
                <button id="previousStory"
                    ${currentStory === 0 ? 'disabled' : ''}>
                    ← Previous
                </button>

                <button id="nextStory"
                    class="primary"
                    ${currentStory === stories.length - 1
                        ? 'disabled' : ''}>
                    Next →
                </button>
            </div>

            <p class="center muted">
                ${currentStory === stories.length - 1
                    ? 'You have reached the last story.'
                    : 'Take your time viewing each story.'}
            </p>

            <button class="wide" data-go="home">
                Close Stories
            </button>
        `;
    }


    // Create menu
    else if(page==='create'){
        screen.innerHTML=`
            <h1>Create</h1>
            <p>What would you like to share?</p>

            <button class="menu" disabled>
                ＋ New story
                <small>Not implemented in this version</small>
            </button>

            <button class="menu" disabled>
                ▷ Video post
                <small>Not implemented in this version</small>
            </button>

            <button class="menu" data-go="picture">
                ▧ Picture post
                <small>Share your favorite photos.</small>
            </button>
        `;
    }

    // Picture selection gallery
    else if(page==='picture'){
        screen.innerHTML=`
            <button data-go="create">← Back</button>

            <h1>New picture post</h1>

            <p>Choose a photo from your gallery.</p>
            <p class="muted">Recent photos · 9 photos</p>

            <div class="gallery">
                ${photos.map((p,i)=>`
                    <button class="photo"
                        data-photo="${i}"
                        aria-label="Select photo ${i+1}"
                        aria-pressed="${selected.has(i)}">

                        <img src="${p}" alt="Gallery photo ${i+1}">
                    </button>
                `).join('')}
            </div>

            <p id="count" role="status">
                ${selected.size} photo(s) selected
            </p>

            <button id="next"
                class="primary wide"
                ${selected.size?'':'disabled'}>
                Next
            </button>
        `;
    }

    // Profile screen
    else if(page==='profile'){
        const profilePhotos=[
            ...posts.flat().map(i=>photos[i]),
            images.feed,
            images.garden,
            images.coffee,
            images.sunset
        ];

        screen.innerHTML=`
            <h1>Profile</h1>

            ${person()}

            ${profile.show
                ?`<p>${esc(profile.bio)}</p>`
                :'<p class="muted">Personal information hidden</p>'}

            <div class="actions profile-actions">
                <button class="primary" data-go="edit">
                    Edit Profile
                </button>

                <button data-go="share">
                    Share Profile
                </button>
            </div>

            <p class="center muted">
                ${4+posts.length} posts · 100 followers · 100 following
            </p>

            <div class="tabs">
                ${['Posts','Videos','Tags'].map(t=>`
                    <button data-tab="${t}"
                        class="${tab===t?'primary':''}"
                        aria-pressed="${tab===t}">
                        ${t}
                    </button>
                `).join('')}
            </div>

            ${tab==='Posts'
                ?`
                    <div class="profilegrid">
                        ${profilePhotos.map(src=>`
                            <div class="tile">
                                <img src="${src}" alt="Profile photo">
                            </div>
                        `).join('')}
                    </div>
                `
                :tab==='Videos'
                ?`
                    <article class="preview-card">
                        <img class="preview-media"
                            src="${images.gardeningVideo}"
                            alt="Gardening video thumbnail">

                        <h2>Gardening moments</h2>

                        <p class="muted">
                            Video preview · Playback not implemented
                        </p>
                    </article>
                `
                :`
                    <p class="notice">
                        Posts from friends and other users
                        that include you will appear here.
                    </p>
                `
            }
        `;
    }

// Settings screen
else if(page==='settings'){
    screen.innerHTML=`
        ${back}

        <h1>Settings</h1>

        <h2>Demo Settings</h2>

        <p class="muted">
            Manage your saved demo activity.
        </p>

        <button class="menu reset-menu" id="resetDemo">
            ↻ Reset Demo

            <small>
                Restore the application to its original state.
            </small>
        </button>
    `;
}

    // Edit profile
    else if(page==='edit'){
        screen.innerHTML=`
            ${back}

            <h1>Edit Profile</h1>

            ${avatar()}

            <p class="muted">Profile picture · demo</p>

            <form id="editForm">

                <label class="field">
                    Name
                    <input name="name"
                        required
                        maxlength="80"
                        value="${esc(profile.name)}">
                </label>

                <label class="field">
                    Bio
                    <textarea name="bio"
                        maxlength="300"
                        rows="3">${esc(profile.bio)}</textarea>
                </label>

                <label class="field">
                    Location
                    <input name="location"
                        maxlength="100"
                        value="${esc(profile.location)}">
                </label>

                <section class="privacy">
                    <strong>Personal Information</strong>

                    <p class="muted">
                        Personal information may include things
                        such as location, age, employer, school,
                        work, and gender.
                    </p>

                    <label>
                        Show on Profile

                        <input type="checkbox"
                            role="switch"
                            name="show"
                            ${profile.show?'checked':''}>
                    </label>

                    <p id="privacyText" class="muted">
                        ${profile.show
                            ?'On: your bio and location are visible.'
                            :'Off: your bio and location stay hidden.'}
                    </p>
                </section>

                <p id="error" class="error" role="alert"></p>

                <button class="primary wide" type="submit">
                    ✓ Save Changes
                </button>

                <button type="button"
                    class="wide"
                    data-go="profile">
                    Cancel
                </button>
            </form>
        `;
    }

    // Share profile
    else if(page==='share'){
        screen.innerHTML=`
            ${back}

            <h1>Share profile</h1>

            <p>Let people know where to find you.</p>

            ${person()}

            <p class="notice">
                Sharing to real accounts is not implemented
                in this local demo.
            </p>
        `;
    }

    
    // Search screen
    else if(page === 'search') {
        screen.innerHTML = `
            <h1>Search</h1>

            <label class="field">
                Find a person

                <input id="searchInput"
                    type="search"
                    value="${esc(searchQuery)}"
                    placeholder="Search by name or username">
            </label>

            <button id="clearSearch" class="wide">
                Clear search
            </button>

            <div id="searchResults" aria-live="polite">
            </div>
        `;

        updateSearchResults();
    }

    // Read-only profile for a searched account
    else if(page === 'account') {
        const account = selectedAccount;

        if (!account) {
            go('search');
            return;
        }

        screen.innerHTML = `
            <button data-go="search">
                ← Back to Search
            </button>

            <h1>Profile</h1>

            <section class="account-profile">
                ${avatar(account.src)}

                <h2>${esc(account.name)}</h2>

                <p class="muted">
                    @${esc(account.handle)}
                </p>

                <p>${esc(account.bio)}</p>
            </section>

            <h2>Posts</h2>

            ${account.pictures.length
                ? account.pictures.map((src, i) => `
                    <article class="post">
                        ${person(
                            account.name,
                            account.src,
                            'Public post · Demo'
                        )}

                        <img class="media"
                            src="${src}"
                            alt="Shared photo ${i + 1} by ${esc(account.name)}">
                    </article>
                `).join('')
                : '<p class="notice">No example posts to display.</p>'
            }

            <button class="wide" data-go="search">
                Back to Search
            </button>
        `;
    }


    // Video feed preview
    else if(page==='video'){
        screen.innerHTML=`
            <h1>Video feed</h1>

            <article class="preview-card">
                <img class="preview-media"
                    src="${images.beachVideo}"
                    alt="Beach sunset video thumbnail">

                <h2>Beautiful beach sunset</h2>

                <p class="muted">Video preview</p>
            </article>

            <article class="preview-card">
                <img class="preview-media"
                    src="${images.foggyBeachVideo}"
                    alt="Foggy beach video thumbnail">

                <h2>A peaceful morning by the ocean</h2>

                <p class="muted">Video preview</p>
            </article>

            <p class="notice">
                Video playback is outside this demo.
            </p>
        `;
    }

    // Marketplace preview
    else if(page==='market'){
        const products=[
            {name:'Denim jacket',src:images.denim},
            {name:'Coffee mug',src:images.mug},
            {name:'Headphones',src:images.headphones},
            {name:'Houseplant',src:images.plant}
        ];

        screen.innerHTML=`
            <h1>Marketplace</h1>

            <div class="market-grid">
                ${products.map(p=>`
                    <article class="product-card">
                        <img src="${p.src}" alt="${esc(p.name)}">

                        <strong>${esc(p.name)}</strong>
                    </article>
                `).join('')}
            </div>

            <p class="notice">
                Marketplace listings are for demonstration only.
            </p>
        `;
    }

    // Alerts preview
    else if(page==='alerts'){
        const alerts=[
            {
                src:images.alert1,
                text:'Someone liked your photo.'
            },
            {
                src:images.alert2,
                text:'You have a new friend request.'
            },
            {
                src:images.alert3,
                text:'Someone commented on your post.'
            },
            {
                src:images.alert4,
                text:'A friend shared a new photo.'
            }
        ];

        screen.innerHTML=`
            ${back}

            <h1>Alerts</h1>

            ${alerts.map(a=>`
                <article class="alert-card">
                    ${avatar(a.src)}

                    <div>
                        <strong>${esc(a.text)}</strong>
                        <p class="muted">Recent activity · Demo</p>
                    </div>
                </article>
            `).join('')}
        `;
    }

    // Other navigation previews
    else{
        const titles={
            messages:'Messages'
        };

        screen.innerHTML=`
            <h1>${titles[page]||'Preview'}</h1>

            <p class="notice">
                Messaging is not available in this prototype.
                Please return to Home to continue.
            </p>

            <button data-go="home">Return home</button>
        `;
    }
}

// Handle navigation and picture posting
document.addEventListener('click',e=>{
    const b=e.target.closest('button');

    if(!b||b.disabled)return;

    if(b.dataset.go){
        if(b.dataset.go==='picture')
            selected.clear();

        go(b.dataset.go)
    }

    else if(b.dataset.photo!==undefined){
        const i=Number(b.dataset.photo);

        selected.has(i)
            ?selected.delete(i)
            :selected.add(i);

        b.setAttribute(
            'aria-pressed',
            String(selected.has(i))
        );

        $('count').textContent=
            `${selected.size} photo(s) selected`;

        $('next').disabled=!selected.size
    }

    else if(b.dataset.tab){
        tab=b.dataset.tab;
        render()
    }

    else if(b.id==='next'&&selected.size){
        $('confirm').showModal()
    }

    else if(b.id==='cancelPost'){
        $('confirm').close()
    }

    else if(b.id==='publish'&&selected.size){
        posts.unshift([...selected]);

        const ok=persist('pear-posts',posts);

        selected.clear();

        $('confirm').close();

        go('home');

        feedback(
            ok?'Post confirmed':'Post confirmed (session only)'
        )
    }

    else if(b.id==='dismiss'){
        $('success').close()
    }
});

// Update privacy feedback
document.addEventListener('change',e=>{
    if(e.target.name==='show'){
        $('privacyText').textContent=e.target.checked
            ?'On: your bio and location are visible.'
            :'Off: your bio and location stay hidden.'
    }
});

// Save profile changes
document.addEventListener('submit',e=>{
    if(e.target.id!=='editForm')return;

    e.preventDefault();

    const f=new FormData(e.target),
        name=String(f.get('name')).trim();

    if(!name){
        $('error').textContent='Please enter your name.';
        return
    }

    profile={
        name,
        bio:String(f.get('bio')).trim(),
        location:String(f.get('location')).trim(),
        show:f.has('show')
    };

    const ok=persist('pear-profile',profile);

    go('home');

    feedback(
        ok?'Changes saved':'Changes saved (session only)'
    )
});


// Mock accounts available through search
function getMockAccounts() {
    return [
        {
            name: profile.name,
            handle: 'mayachen',
            src: images.avatar,
            bio: profile.show
                ? profile.bio
                : 'Personal information hidden',
            pictures: []
        },
        {
            name: 'Alex Morgan',
            handle: 'alexmorgan',
            src: images.storyAlex,
            bio: 'Enjoying nature, traveling, and spending time with family.',
            pictures: [images.sunset, images.beachVideo]
        },
        {
            name: 'Sofia Park',
            handle: 'sofiapark',
            src: images.storySofia,
            bio: 'Coffee lover, gardener, and photography enthusiast.',
            pictures: [images.coffee, images.garden]
        },
        {
            name: 'Jenny Chen',
            handle: 'jennychen',
            src: images.feedAuthor,
            bio: 'Making memories with friends and family.',
            pictures: [images.feed, images.sunset]
        }
    ];
}

// Display matching accounts without rebuilding the page
function updateSearchResults() {
    const results = $('searchResults');

    if (!results) return;

    const q = searchQuery.trim().toLowerCase();

    const matches = getMockAccounts().filter(p =>
        (p.name + ' @' + p.handle)
            .toLowerCase()
            .includes(q)
    );

    if (!q) {
        results.textContent =
            'Enter a name or username to search accounts.';
        return;
    }

    if (!matches.length) {
        results.textContent = 'No matching accounts found.';
        return;
    }

    results.innerHTML = `
        <p class="muted">
            ${matches.length} matching account(s)
        </p>

        ${matches.map(p => `
            <button class="notice search-person search-result"
                data-account="${esc(p.handle)}">

                ${avatar(p.src)}

                <div>
                    <strong>${esc(p.name)}</strong>
                    <br>@${esc(p.handle)}
                    <br><span class="muted">View profile</span>
                </div>

                <span class="result-arrow" aria-hidden="true">
                    ›
                </span>
            </button>
        `).join('')}
    `;
}

// Update results as the user types
document.addEventListener('input', e => {
    if (e.target.id !== 'searchInput') return;

    searchQuery = e.target.value;
    updateSearchResults();
});

// Open accounts and clear search
document.addEventListener('click', e => {
    const button = e.target.closest('button');

    if (!button || button.disabled) return;

    if (button.dataset.account) {
        selectedAccount = getMockAccounts().find(
            p => p.handle === button.dataset.account
        );

        if (selectedAccount) {
            go('account');
        }
    }

    if (button.id === 'clearSearch') {
        searchQuery = '';
        $('searchInput').value = '';
        updateSearchResults();
        $('searchInput').focus();
    }
});

// Handle story selection and navigation
document.addEventListener('click', e => {
    const button = e.target.closest('button');

    if (!button || button.disabled) return;

    if (button.dataset.story !== undefined) {
        openStory(Number(button.dataset.story));
    }

    if (button.id === 'previousStory') {
        openStory(currentStory - 1);
    }

    if (button.id === 'nextStory') {
        openStory(currentStory + 1);
    }
});

// Handle demo reset
document.addEventListener('click',e=>{
    const button=e.target.closest('button');

    if(!button||button.disabled)return;

    if(button.id==='resetDemo'){
        $('resetConfirm').showModal();
    }

    else if(button.id==='cancelReset'){
        $('resetConfirm').close();
    }

    else if(button.id==='confirmReset'){
        try{
            localStorage.removeItem('pear-profile');
            localStorage.removeItem('pear-posts');
            localStorage.removeItem('pear-viewed-stories');
        }
        catch{
            $('resetConfirm').close();

            feedback('Unable to reset saved demo data.');
            return;
        }

        profile={...defaults};
        posts=[];
        selected.clear();

        searchQuery='';
        selectedAccount=null;

        currentStory=0;
        viewedStories.clear();

        tab='Posts';

        $('resetConfirm').close();

        go('home');

        feedback('Demo successfully reset');
    }
});

render();
