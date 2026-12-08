document.addEventListener('DOMContentLoaded', () => {
    const isFirstVisit = !localStorage.getItem('lkzr_legal_visited');
    if (isFirstVisit) {
        runPreloader();
        localStorage.setItem('lkzr_legal_visited', 'true');
    } else {
        document.getElementById('preloader').style.display = 'none';
        initializeApplication();
    }

    function runPreloader() {
        const preloader = document.getElementById('preloader');
        const bar = document.getElementById('preloaderBar');
        const percent = document.getElementById('preloaderPercent');
        const subtitle = document.querySelector('.preloader__subtitle');
        const messages = [
            'Opening the case files…',
            'Sorting key vocabulary…',
            'Swearing in the witnesses…',
            'Preparing your study list…',
            'Court is now in session.'
        ];
        const duration = 3500, tick = 50;
        const step = 100 / (duration / tick);
        let progress = 0;
        const timer = setInterval(() => {
            progress += step;
            if (progress >= 100) {
                clearInterval(timer);
                bar.style.width = '100%';
                percent.textContent = '100%';
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    setTimeout(() => { preloader.style.display = 'none'; initializeApplication(); }, 600);
                }, 500);
            } else {
                bar.style.width = progress + '%';
                percent.textContent = Math.floor(progress) + '%';
                const i = Math.floor(progress / 20);
                if (i < messages.length) subtitle.textContent = messages[i];
            }
        }, tick);
    }

    function initializeApplication() {
        // [title, year, rating, level, category, overview, study focus, [[term, definition] x4]]
        const rows = [
            // Criminal Trials
            ['12 Angry Men', 1957, 9.0, 'B2', 'Criminal Law',
             'Twelve jurors must decide whether a teenager is guilty of murder, and one of them refuses to vote with the rest.',
             'The whole film takes place in the jury room, so it is a clear model of how people argue, doubt and persuade in formal English. Listen for how the jurors challenge evidence politely but firmly, and how "reasonable doubt" shapes every argument.',
             [['reasonable doubt', 'the standard of proof in a criminal trial; if a juror has it, they must vote not guilty'], ['unanimous verdict', 'a decision on which all jurors agree'], ['deliberation', 'the jurors\' private discussion before they decide'], ['acquittal', 'a formal decision that the defendant is not guilty']]],
            ['Primal Fear', 1996, 7.7, 'B2', 'Criminal Law',
             'A confident defense attorney takes the case of an altar boy accused of murdering an archbishop.',
             'A fast-moving thriller that shows the early stages of a criminal case: the charge, the plea and the strategy. Notice how the lawyer talks to his client, to the prosecutor and to the judge in three different registers.',
             [['arraignment', 'the first court hearing, where charges are read and the defendant enters a plea'], ['plea', 'the defendant\'s formal answer to the charge: guilty or not guilty'], ['prosecutor', 'the lawyer who brings the case on behalf of the state'], ['insanity defense', 'an argument that the defendant was not legally responsible because of mental illness']]],
            ['Anatomy of a Murder', 1959, 8.0, 'C1', 'Criminal Law',
             'A small-town lawyer defends an army lieutenant who admits he killed a man but claims he acted in a moment of madness.',
             'One of the most detailed courtroom films ever made, with long exchanges over what the court may and may not hear. Good for studying precise, formal questioning and the language of defenses.',
             [['irresistible impulse', 'a defense claiming the defendant could not control their actions'], ['admissible evidence', 'evidence that the court allows the jury to consider'], ['the prosecution', 'the side that tries to prove the defendant\'s guilt'], ['motion', 'a formal request that a judge make a ruling']]],
            ['Presumed Innocent', 1990, 6.9, 'B2', 'Criminal Law',
             'A prosecutor is accused of murdering a colleague and has to defend himself in the courtroom where he used to work.',
             'The title itself is a legal principle. The film is useful for office and court vocabulary and for hearing how professionals talk about evidence, suspicion and loyalty.',
             [['presumption of innocence', 'the principle that a person is innocent until the prosecution proves guilt'], ['chief deputy prosecutor', 'a senior lawyer in a prosecutor\'s office'], ['dismissal', 'the ending of a case by the court before a verdict'], ['evidence tampering', 'illegally changing or hiding evidence']]],
            ['Fracture', 2007, 7.2, 'B2', 'Criminal Law',
             'A young prosecutor believes he has an easy win against a man who shot his wife, until the evidence starts to disappear.',
             'A short, tense duel between two clever speakers. It is a good source for the language of evidence, confessions and the rules about being tried twice.',
             [['circumstantial evidence', 'indirect evidence from which a fact can be inferred'], ['double jeopardy', 'the rule that a person cannot be tried twice for the same crime'], ['confession', 'a statement in which a person admits guilt'], ['attempted murder', 'trying to kill someone without succeeding']]],
            // Rights & Justice
            ['A Few Good Men', 1992, 7.7, 'C1', 'Rights & Justice',
             'Two Marines are accused of killing a fellow soldier, and a young navy lawyer must take on a powerful colonel to defend them.',
             'The military courtroom brings its own vocabulary and a famous cross-examination. Study how a lawyer builds pressure with short, direct questions.',
             [['court-martial', 'a trial held in a military court'], ['chain of command', 'the line of authority from senior to junior officers'], ['cross-examination', 'questioning of a witness called by the other side'], ['perjury', 'lying under oath in court']]],
            ['To Kill a Mockingbird', 1962, 8.3, 'B2', 'Rights & Justice',
             'In the American South of the 1930s, a lawyer defends a Black man falsely accused of a crime and faces the prejudice of his whole town.',
             'A moving film about equal justice, with one of the best closing arguments in cinema. The English is clear and measured, so it works well for learners who want to hear formal speech at a calm pace.',
             [['prejudice', 'an unfair opinion formed without knowing the facts'], ['equal protection', 'the principle that the law must treat everyone the same way'], ['counsel for the defense', 'the lawyer representing the accused'], ['closing argument', 'a lawyer\'s final speech to the jury']]],
            ['A Time to Kill', 1996, 7.5, 'B2', 'Rights & Justice',
             'A father takes the law into his own hands, and a young lawyer must persuade a divided Mississippi jury to see his side.',
             'Strong on jury selection and the question of whether a fair trial is possible in a hostile town. Pay attention to the final speech and its emotional, persuasive language.',
             [['change of venue', 'moving a trial to another location to get a fair jury'], ['self-defense', 'the legal right to use force to protect yourself or others'], ['jury selection', 'the process of choosing the people who will serve on a jury'], ['sentence', 'the punishment given by a court']]],
            // Civil & Family
            ['The Verdict', 1982, 7.7, 'C1', 'Civil & Family',
             'A struggling alcoholic lawyer takes a medical negligence case that could finally restore his self-respect.',
             'The best film here for civil litigation: settlement offers, the burden on the plaintiff and the fight over what the jury may hear. The dialogue is quiet and precise, so it rewards careful listening.',
             [['medical malpractice', 'harm caused by a doctor\'s professional negligence'], ['settlement', 'an agreement that ends a lawsuit, usually with a payment'], ['plaintiff', 'the person who brings a civil case to court'], ['inadmissible', 'not allowed to be used as evidence']]],
            ['Philadelphia', 1993, 7.7, 'B2', 'Civil & Family',
             'A lawyer fired from his firm sues for discrimination, and the one attorney willing to represent him is a man with his own prejudices.',
             'A clear introduction to employment law. It also shows how witnesses are questioned in a deposition and how lawyers argue about motives.',
             [['wrongful termination', 'firing an employee for an unlawful reason'], ['discrimination', 'unfair treatment because of who a person is'], ['deposition', 'sworn testimony given outside court and recorded'], ['to sue', 'to bring a civil case against someone']]],
            ['Kramer vs. Kramer', 1979, 7.8, 'B2', 'Civil & Family',
             'After his wife leaves, a busy father learns to raise his son alone, and then they meet again in a custody battle.',
             'A family-law story told in everyday language, with a short but powerful courtroom section. Useful for custody vocabulary and for the way lawyers question parents.',
             [['custody', 'the legal right and duty to take care of a child'], ['joint custody', 'an arrangement in which both parents share custody'], ['visitation rights', 'the right of a parent to spend time with a child'], ['child support', 'regular payments made to help raise a child']]],
            ['Runaway Jury', 2003, 7.1, 'B2', 'Civil & Family',
             'During a major lawsuit against a gun manufacturer, a mysterious juror and his partner offer to sell the verdict.',
             'A modern thriller about big civil cases and the people who try to influence them. Good for liability, damages and the vocabulary of jury work.',
             [['liability', 'legal responsibility for harm or damage'], ['jury tampering', 'illegally trying to influence a juror'], ['damages', 'money a court orders someone to pay for a loss'], ['verdict', 'the jury\'s final decision in a case']]],
            // Legal Practice
            ['My Cousin Vinny', 1992, 7.5, 'B2', 'Legal Practice',
             'A newly qualified lawyer from New York arrives in the South to defend his cousin and a friend, and learns courtroom rules the hard way.',
             'A comedy that teaches by mistakes: Vinny does almost everything wrong at first. It is excellent for objections, witness questions and the difference between formal and informal speech.',
             [['objection', 'a formal protest against a question or a piece of evidence'], ['discovery', 'the exchange of evidence between the sides before trial'], ['expert witness', 'a witness with special knowledge who gives an opinion'], ['cross-examination', 'questioning of the other side\'s witness']]],
            ['The Lincoln Lawyer', 2011, 7.3, 'B2', 'Legal Practice',
             'A defense attorney who works out of his car takes a case that turns out to be connected to his own past.',
             'A realistic picture of daily practice: clients, bail hearings and deals with prosecutors. Listen for the practical, conversational English that lawyers use outside the courtroom.',
             [['plea bargain', 'an agreement to plead guilty in exchange for a lighter charge or sentence'], ['attorney-client privilege', 'the rule that a lawyer must keep a client\'s information confidential'], ['bail', 'money paid to a court so a defendant can wait for trial outside jail'], ['retainer', 'an advance payment to a lawyer for future work']]],
            ['The Judge', 2014, 7.4, 'B2', 'Legal Practice',
             'A city lawyer returns to his small hometown to defend his father, a respected judge accused of murder.',
             'A family drama with a long trial. Shows how a lawyer must deal with conflicts of interest and how a judge speaks about the law from the other side of the bench.',
             [['conflict of interest', 'a situation in which personal ties could affect professional judgment'], ['manslaughter', 'killing a person without planning to do so'], ['to recuse oneself', 'to step aside from a case because of a possible bias'], ['appeal', 'a request to a higher court to review a decision']]]
        ];

        const posters = {
            '12 Angry Men': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQFM9MHnKNiyLWK9q2EO80z7W636UxShcd2zVJgI3jhMU6Z1kMdcrVCqc&s=10',
            'A Few Good Men': 'https://m.media-amazon.com/images/M/MV5BOGVhMTUwYzEtZGQ1ZC00Nzg1LTk0OGUtMDk0NDM0ZmZlN2E0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
            'To Kill a Mockingbird': 'https://m.media-amazon.com/images/M/MV5BZTlkYWU4MGEtZmQyYi00OWEzLTgzY2EtYzVjOTEzYzAyNTk1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
            'Primal Fear': 'https://m.media-amazon.com/images/M/MV5BZTJlYjM5MTYtZWU3YS00ZDRhLTk1MWEtZGQyODc1ZDU2MWEwXkEyXkFqcGc@._V1_.jpg',
            'My Cousin Vinny': 'https://m.media-amazon.com/images/M/MV5BMTQxNDYzMTg1M15BMl5BanBnXkFtZTgwNzk4MDgxMTE@._V1_.jpg',
            'Anatomy of a Murder': 'https://m.media-amazon.com/images/I/71jRO8kohVL._UF1000,1000_QL80_.jpg',
            'The Verdict': 'https://m.media-amazon.com/images/M/MV5BZGNhMzRhNTgtOWUwMy00MGNmLThmZjEtZWMxNDM0N2ZlNzM2XkEyXkFqcGc@._V1_.jpg',
            'Philadelphia': 'https://m.media-amazon.com/images/M/MV5BYzEzZmMwMmMtNDgxYi00YTAwLWFkMjQtOGQzNmUxMGU1YWYwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
            'Kramer vs. Kramer': 'https://m.media-amazon.com/images/M/MV5BNTJmYjYwZDMtYmU5MS00OWM0LWIxZTctZTcxODJkOTU4ZDMxXkEyXkFqcGc@._V1_.jpg',
            'A Time to Kill': 'https://m.media-amazon.com/images/M/MV5BYmNiYzY1N2ItZDZiNC00ZGMyLWJlZjktZDE1MDI3NDBlYjE5XkEyXkFqcGc@._V1_.jpg',
            'The Lincoln Lawyer': 'https://m.media-amazon.com/images/M/MV5BMTQ4NDE4NTY5MV5BMl5BanBnXkFtZTcwODQyMTkxNA@@._V1_.jpg',
            'Runaway Jury': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSANcxtNFqb5a_nJbBSXVp1nK-mGR3juccVs9GAx1QyCs-L6_CRuSrGAMo&s=10',
            'The Judge': 'https://m.media-amazon.com/images/M/MV5BMTcyNzIxOTIwMV5BMl5BanBnXkFtZTgwMzE0NjQwMjE@._V1_.jpg',
            'Fracture': 'https://m.media-amazon.com/images/M/MV5BMzIzNjQyMzkwM15BMl5BanBnXkFtZTcwOTg5ODQ0MQ@@._V1_.jpg',
            'Presumed Innocent': 'https://m.media-amazon.com/images/M/MV5BMjMyODU4NjQwMV5BMl5BanBnXkFtZTgwMTkwNTg4NjE@._V1_FMjpg_UX1000_.jpg'
        };

        // Facts about legal English, shown in the "Did you know?" cards
        const legalFacts = [
            'After the Norman Conquest of 1066, French became the language of English courts. That is why so many legal words, such as attorney, verdict, felony and tort, come from French.',
            'Lawyers love word pairs like "null and void", "cease and desist" and "aid and abet". Many of them combine an old English word with a French or Latin one, so that every listener understood.',
            '"Pro bono" comes from the Latin pro bono publico, "for the public good". It means legal work done for free.',
            '"Habeas corpus" is Latin for roughly "you shall have the body". It is a legal order to bring a detained person before a court.',
            '"Alibi" is Latin for "elsewhere". Your alibi is proof that you were somewhere else when the crime happened.',
            '"Jury" comes from an Anglo-Norman word meaning "to swear". Jurors were originally people who swore an oath to tell the truth.',
            'In a criminal case the prosecution must prove guilt "beyond a reasonable doubt". In most civil cases the plaintiff only needs "a preponderance of the evidence", meaning more likely than not.',
            'In the UK, a barrister speaks in court and a solicitor usually advises clients outside it. In the US both are simply called lawyers or attorneys.',
            'The "Plain English" movement asks lawyers to stop using old words like "hereinafter" and "witnesseth", so that ordinary people can understand contracts.',
            'In a courtroom, "the bar" is the railing that separates the public area from the part where lawyers work. That is why people are "called to the bar" when they become lawyers in some countries.',
            '"Voir dire", the questioning of possible jurors, comes from Law French. It is often explained as "to speak the truth".'
        ];
        let lastFact = -1;
        function showFacts() {
            document.querySelectorAll('[data-fact]').forEach(card => {
                let i;
                do { i = Math.floor(Math.random() * legalFacts.length); } while (i === lastFact);
                lastFact = i;
                card.querySelector('.fact-card__text').textContent = legalFacts[i];
            });
        }
        document.querySelectorAll('.fact-card__btn').forEach(btn => btn.addEventListener('click', () => {
            let i;
            do { i = Math.floor(Math.random() * legalFacts.length); } while (i === lastFact);
            lastFact = i;
            btn.closest('.fact-card').querySelector('.fact-card__text').textContent = legalFacts[i];
        }));

        const moviesDatabase = {};
        rows.forEach(r => {
            const m = { title: r[0], year: r[1], rating: r[2], level: r[3], category: r[4], overview: r[5], description: r[6], vocab: r[7], poster: posters[r[0]] };
            (moviesDatabase[m.category] = moviesDatabase[m.category] || []).push(m);
        });
        const allMovies = Object.values(moviesDatabase).flat();
        const findMovie = title => allMovies.find(m => m.title === title);

        const featuredMovies = {
            angrymen: '12 Angry Men',
            goodmen: 'A Few Good Men',
            vinny: 'My Cousin Vinny',
            verdict: 'The Verdict'
        };

        // Generated typographic covers: no external images needed
        const coverColors = { 'Criminal Law': ['#1f3a5f', '#0f1f35'], 'Rights & Justice': ['#6b2d2d', '#341515'], 'Civil & Family': ['#2f5a4a', '#16302a'], 'Legal Practice': ['#5a4a2a', '#2c2412'] };
        function wrapTitle(title) {
            const words = title.split(' '), lines = [];
            let line = '';
            words.forEach(w => {
                if ((line + ' ' + w).trim().length > 13 && line) { lines.push(line); line = w; }
                else line = (line + ' ' + w).trim();
            });
            if (line) lines.push(line);
            return lines;
        }
        function coverFor(movie) {
            const c = coverColors[movie.category];
            const lines = wrapTitle(movie.title);
            const startY = 170 - (lines.length - 1) * 20;
            const text = lines.map((l, i) => `<text x="150" y="${startY + i * 40}" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="700" fill="#f7efb2">${l.replace(/&/g, '&amp;')}</text>`).join('');
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect width="300" height="420" fill="url(#g)"/><rect x="14" y="14" width="272" height="392" fill="none" stroke="#f7efb2" stroke-opacity=".55" stroke-width="2"/><text x="150" y="80" text-anchor="middle" font-size="34" fill="#f7efb2">⚖</text>${text}<text x="150" y="365" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#f7efb2" fill-opacity=".8">${movie.year}</text></svg>`;
            return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        }

        // Real poster first; the generated cover is the fallback if a link fails
        const imageFor = m => m.poster || coverFor(m);
        document.addEventListener('error', e => {
            const img = e.target;
            if (img.tagName !== 'IMG' || img.dataset.fallbackDone) return;
            const movie = allMovies[+img.dataset.index];
            if (!movie) return;
            img.dataset.fallbackDone = '1';
            img.src = coverFor(movie);
        }, true);

        let likedMovies = JSON.parse(localStorage.getItem('lkzr_legal_likes') || '[]');
        let favoriteMovies = JSON.parse(localStorage.getItem('lkzr_legal_favs') || '[]');
        let currentSelectedGenre = 'Criminal Law';
        let currentFeaturedMovie = null;
        let currentModalMovie = null;
        let userHasRated = localStorage.getItem('lkzr_legal_rated') === 'true';
        const globalRatingStats = { totalVotes: 0, totalSum: 0, averageRating: 0 };

        const modalElement = document.getElementById('movieModal');
        const carouselElement = document.getElementById('carousel');
        const genreButtons = document.querySelectorAll('.genre-btn');
        const quickButtons = document.querySelectorAll('.quick-btn');
        const starElements = document.querySelectorAll('.star');
        const searchInput = document.getElementById('searchInput');
        const sortSelect = document.getElementById('sortSelect');
        const quizResult = document.getElementById('quizResult');
        const ratingMessage = document.getElementById('ratingMessage');
        const genreKeys = Object.keys(moviesDatabase);

        function updateGlobalRatingDisplay() {
            document.getElementById('globalRatingValue').textContent = globalRatingStats.averageRating.toFixed(1);
            document.getElementById('globalVotes').textContent = globalRatingStats.totalVotes;
        }

        function checkUserRatingStatus() {
            if (userHasRated) {
                ratingMessage.textContent = 'Thank you for rating the portal.';
                starElements.forEach(s => s.classList.add('rated'));
            } else {
                ratingMessage.textContent = 'How useful is this portal for your studies?';
            }
        }

        function filterAndSortMovies(list, query, sortMethod) {
            const q = query.trim().toLowerCase();
            const out = q ? list.filter(m =>
                m.title.toLowerCase().includes(q) ||
                m.overview.toLowerCase().includes(q) ||
                m.description.toLowerCase().includes(q) ||
                m.vocab.some(v => v[0].toLowerCase().includes(q))) : [...list];
            if (sortMethod === 'name') out.sort((a, b) => a.title.localeCompare(b.title));
            else if (sortMethod === 'year') out.sort((a, b) => b.year - a.year);
            else if (sortMethod === 'rating') out.sort((a, b) => b.rating - a.rating);
            return out;
        }

        function cardHTML(movie, pillText) {
            const liked = likedMovies.includes(movie.title);
            const fav = favoriteMovies.includes(movie.title);
            const idx = allMovies.indexOf(movie);
            return `
            <div class="card show" data-index="${idx}">
                <div class="card-poster"><img src="${imageFor(movie)}" data-index="${idx}" referrerpolicy="no-referrer" loading="lazy" alt="${movie.title} cover"></div>
                <div class="card-title-row">
                    <span class="card-title">${movie.title}</span>
                    <span class="card-meta">${movie.year} · ${movie.level}</span>
                </div>
                <div class="card-desc">${movie.overview}</div>
                <div class="card-actions">
                    <span class="pill">${pillText}</span>
                    <button class="like-btn ${liked ? 'active' : ''}" data-action="like" data-index="${idx}">${liked ? '♥ Liked' : '♡ Like'}</button>
                    <button class="fav-btn ${fav ? 'active' : ''}" data-action="fav" data-index="${idx}">${fav ? '★ On my list' : '☆ Add to list'}</button>
                </div>
            </div>`;
        }

        function renderMoviesByGenre(genre) {
            const list = filterAndSortMovies(moviesDatabase[genre] || [], searchInput.value, sortSelect.value);
            if (!list.length) return '<div class="no-results">No films match your search.</div>';
            return list.map(m => cardHTML(m, genre)).join('');
        }

        function rebuildCarouselContent() {
            let html = '';
            genreKeys.forEach(g => {
                html += `<div class="panel-col"><h3 class="genre-title">${g}</h3><div class="grid">${renderMoviesByGenre(g)}</div></div>`;
            });
            html += '<div class="panel-col"><h3 class="genre-title">My Study List</h3><div class="grid">';
            const favs = favoriteMovies.map(findMovie).filter(Boolean);
            html += favs.length ? favs.map(m => cardHTML(m, 'Study list')).join('') : '<p class="no-favorites">Your study list is empty. Add films you want to work through.</p>';
            html += '</div></div>';
            carouselElement.innerHTML = html;
        }

        // One delegated listener for cards and their buttons
        carouselElement.addEventListener('click', e => {
            const btn = e.target.closest('button[data-action]');
            if (btn) {
                e.stopPropagation();
                const movie = allMovies[+btn.dataset.index];
                if (btn.dataset.action === 'like') toggleLike(movie.title);
                else toggleFav(movie.title);
                return;
            }
            const card = e.target.closest('.card');
            if (card) openMovieModal(allMovies[+card.dataset.index]);
        });

        function setFeaturedMovie(key) {
            const movie = findMovie(featuredMovies[key]);
            if (!movie) return;
            currentFeaturedMovie = movie;
            document.getElementById('featuredTitle').textContent = movie.title;
            document.getElementById('featuredDesc').textContent = movie.overview + ' ' + movie.description;
            document.getElementById('featuredPoster').innerHTML = `<img src="${imageFor(movie)}" data-index="${allMovies.indexOf(movie)}" referrerpolicy="no-referrer" alt="${movie.title} cover">`;
            quickButtons.forEach(b => b.classList.toggle('active', b.dataset.movie === key));
        }

        function selectRandomFeaturedMovie() {
            const keys = Object.keys(featuredMovies);
            setFeaturedMovie(keys[Math.floor(Math.random() * keys.length)]);
        }

        function updateModalButtons() {
            if (!currentModalMovie) return;
            const t = currentModalMovie.title;
            document.getElementById('modalLike').textContent = likedMovies.includes(t) ? '♥ Liked' : '♡ Like';
            document.getElementById('modalFav').textContent = favoriteMovies.includes(t) ? '★ On my study list' : '☆ Add to study list';
        }

        function openMovieModal(movie) {
            currentModalMovie = movie;
            const mi = document.getElementById('modalPosterImg');
            mi.removeAttribute('data-fallback-done');
            mi.dataset.index = allMovies.indexOf(movie);
            mi.referrerPolicy = 'no-referrer';
            mi.src = imageFor(movie);
            document.getElementById('modalTitle').textContent = movie.title;
            document.getElementById('modalMeta').textContent = `${movie.year} • ★ ${movie.rating} • Level ${movie.level} • ${movie.category}`;
            document.getElementById('modalDesc').textContent = movie.description;
            document.getElementById('modalCast').innerHTML =
                '<div class="vocab-title">Key vocabulary</div><dl class="vocab-list">' +
                movie.vocab.map(v => `<dt>${v[0]}</dt><dd>${v[1]}</dd>`).join('') + '</dl>';
            updateModalButtons();
            modalElement.classList.add('show');
            document.body.style.overflow = 'hidden';
        }

        function closeMovieModal() {
            modalElement.classList.remove('show');
            document.body.style.overflow = 'auto';
        }

        function toggleLike(title) {
            likedMovies = likedMovies.includes(title) ? likedMovies.filter(t => t !== title) : [...likedMovies, title];
            localStorage.setItem('lkzr_legal_likes', JSON.stringify(likedMovies));
            rebuildCarouselContent();
            updateModalButtons();
        }

        function toggleFav(title) {
            favoriteMovies = favoriteMovies.includes(title) ? favoriteMovies.filter(t => t !== title) : [...favoriteMovies, title];
            localStorage.setItem('lkzr_legal_favs', JSON.stringify(favoriteMovies));
            rebuildCarouselContent();
            updateModalButtons();
        }

        function switchToGenre(genre) {
            genreButtons.forEach(b => b.classList.toggle('active', b.dataset.genre === genre));
            const i = genre === 'Favorites' ? genreKeys.length : genreKeys.indexOf(genre);
            if (i >= 0) carouselElement.style.transform = `translateX(-${i * 100}%)`;
            currentSelectedGenre = genre;
        }

        function handlePortalRating(value) {
            const feedback = document.getElementById('ratingFeedback');
            if (userHasRated) { feedback.textContent = 'You have already rated the portal. Thank you!'; return; }
            starElements.forEach((s, i) => {
                s.classList.toggle('active', i < value);
                s.textContent = i < value ? '★' : '☆';
            });
            globalRatingStats.totalVotes += 1;
            globalRatingStats.totalSum += value;
            globalRatingStats.averageRating = globalRatingStats.totalSum / globalRatingStats.totalVotes;
            localStorage.setItem('lkzr_legal_rated', 'true');
            userHasRated = true;
            feedback.textContent = `Thank you for your ${value}-star rating.`;
            ratingMessage.textContent = 'Your rating has been added.';
            updateGlobalRatingDisplay();
        }

        function handleQuizSubmission() {
            const checked = [...document.querySelectorAll('.quiz-option input:checked')].map(c => c.dataset.target);
            if (!checked.length) { quizResult.textContent = 'Please choose at least one topic to get suggestions.'; return; }
            const scored = allMovies.map(m => {
                let score = 0;
                if (checked.includes(m.category)) score += 2;
                if (checked.includes('Classic') && m.year < 1985) score += 1;
                if (checked.includes('Easier') && m.level === 'B2') score += 1;
                return { m, score };
            }).filter(x => x.score > 0)
              .sort((a, b) => b.score - a.score || b.m.rating - a.m.rating)
              .slice(0, 3);
            quizResult.innerHTML = scored.length
                ? '<div class="recommendations-title">Start with these films:</div>' +
                  scored.map(x => `<div class="recommendation-item"><strong>${x.m.title}</strong> (${x.m.year}) — ★ ${x.m.rating}, level ${x.m.level}</div>`).join('')
                : 'No suggestions found. Try a different combination.';
        }

        genreButtons.forEach(b => b.addEventListener('click', () => switchToGenre(b.dataset.genre)));
        quickButtons.forEach(b => b.addEventListener('click', () => setFeaturedMovie(b.dataset.movie)));
        document.getElementById('featuredRandom').addEventListener('click', selectRandomFeaturedMovie);
        document.getElementById('featuredOpen').addEventListener('click', () => {
            if (!currentFeaturedMovie) selectRandomFeaturedMovie();
            openMovieModal(currentFeaturedMovie);
        });
        searchInput.addEventListener('input', rebuildCarouselContent);
        sortSelect.addEventListener('change', rebuildCarouselContent);
        document.getElementById('modalClose').addEventListener('click', closeMovieModal);
        document.getElementById('modalLike').addEventListener('click', () => currentModalMovie && toggleLike(currentModalMovie.title));
        document.getElementById('modalFav').addEventListener('click', () => currentModalMovie && toggleFav(currentModalMovie.title));
        document.getElementById('modalTrailer').addEventListener('click', () => {
            if (currentModalMovie) window.open('https://www.youtube.com/results?search_query=' + encodeURIComponent(`${currentModalMovie.title} ${currentModalMovie.year} official trailer`), '_blank');
        });
        starElements.forEach(s => s.addEventListener('click', () => handlePortalRating(parseInt(s.dataset.value, 10))));
        document.getElementById('quizSubmit').addEventListener('click', handleQuizSubmission);
        modalElement.addEventListener('click', e => { if (e.target === modalElement) closeMovieModal(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMovieModal(); });

        showFacts();
        rebuildCarouselContent();
        switchToGenre('Criminal Law');
        selectRandomFeaturedMovie();
        checkUserRatingStatus();
        updateGlobalRatingDisplay();
    }
});
