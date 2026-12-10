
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
    subtitle=profile.show?profile.location:'Facebook demo'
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
        inProfile=['profile','edit','share','alerts'].includes(page);

    header.dataset.go=inProfile?'alerts':'messages';
    header.textContent=inProfile?'♧ Alerts':'✉';

    header.setAttribute(
        'aria-label',
        inProfile?'Alerts':'Messages'
    );

    const activePage=['edit','share','alerts'].includes(page)
        ?'profile'
        :['create','picture','messages'].includes(page)
        ?'home'
        :page;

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
        const stories=[
            {name:profile.name,src:images.avatar},
            {name:'Alex Morgan',src:images.storyAlex},
            {name:'Sofia Park',src:images.storySofia}
        ];

        screen.innerHTML=`
            <strong>Stories</strong>

            <div class="stories">
                ${stories.map(s=>`
                    <div class="story">
                        ${avatar(s.src)}
                        <br>${esc(s.name)}
                    </div>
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
                ${person('Jenny Chen',images.feedAuthor,'Facebook demo')}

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
    else if(page==='search'){
        screen.innerHTML=`
            <h1>Search</h1>

            <label class="field">
                Find a person

                <input id="searchInput"
                    type="search"
                    placeholder="Search by name or username">
            </label>

            <div id="searchResults" aria-live="polite">
                Enter a name to search mock accounts.
            </div>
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
                This screen is a navigation preview.
                The functional flows are Picture Post
                and Edit Profile.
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

// Existing mock search functionality
document.addEventListener('input',e=>{
    if(e.target.id!=='searchInput')return;

    const q=e.target.value.trim().toLowerCase();

    const people=[
        {
            name:profile.name,
            handle:'mayachen',
            src:images.avatar
        },
        {
            name:'Alex Morgan',
            handle:'alexmorgan',
            src:images.storyAlex
        },
        {
            name:'Sofia Park',
            handle:'sofiapark',
            src:images.storySofia
        },
        {
            name:'Jenny Chen',
            handle:'jennychen',
            src:images.feedAuthor
        }
    ];

    const matches=people.filter(p=>
        (p.name+' @'+p.handle).toLowerCase().includes(q)
    );

    $('searchResults').innerHTML=!q
        ?'Enter a name to search mock accounts.'
        :matches.length
        ?matches.map(p=>`
            <div class="notice search-person">
                ${avatar(p.src)}

                <div>
                    <strong>${esc(p.name)}</strong>
                    <br>@${esc(p.handle)}
                </div>
            </div>
        `).join('')
        :'No matching accounts found.';
});

render();
