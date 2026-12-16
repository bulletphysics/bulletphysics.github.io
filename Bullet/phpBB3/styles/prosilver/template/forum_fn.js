// Static counterpart of phpBB's forum script. Only pages saved with the
// original query strings load this file. The mirror stores "?" in filenames.
(() => {
    const avatars = document.querySelectorAll('img.avatar[src^="./download/file.php?avatar="]');
    for (const image of avatars) {
        // A few avatars were never archived. Keep the author's name visible.
        image.addEventListener('error', () => image.remove(), { once: true });
        image.src = image.getAttribute('src').replace('?', '%3F');
    }

    const links = document.querySelectorAll(
        'a[href^="./index.php?"], a[href^="./viewforum.php?"], a[href^="./viewtopic.php?"]'
    );
    for (const link of links) {
        const url = new URL(link.href);
        url.searchParams.delete('sid');
        const page = url.pathname.split('/').pop();

        if (page === 'index.php' && !url.search) {
            link.href = './';
        } else if (/^#p\d+$/.test(url.hash) && document.getElementById(url.hash.slice(1))) {
            // Many posts have no standalone file. Link to the post on this page.
            link.href = url.hash;
        } else if (/^\?[ftp]=\d+(&start=\d+)?$/.test(url.search)) {
            // The mirror saved topic pagination targets only from forum listings.
            if (page === 'viewtopic.php' && url.searchParams.has('start') &&
                !document.body.classList.contains('section-viewforum')) {
                continue;
            }

            link.href = page + '%3F' + url.search.slice(1) + '.html' + url.hash;
        }
    }
})();
