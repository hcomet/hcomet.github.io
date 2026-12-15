// Bootstrap popover related
var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
    popoverTriggerEl.addEventListener('shown.bs.popover', () => {
    const popoverInstance = bootstrap.Popover.getInstance(popoverTriggerEl);
    const popoverTip = document.getElementById(popoverTriggerEl.getAttribute('aria-describedby'));
    if (!popoverInstance || !popoverTip) 
    { 
        return;
    }

    const images = popoverTip.querySelectorAll('img');
    if (images.length != 0)
    {
        popoverInstance.update();
    }
    });

    return new bootstrap.Popover(popoverTriggerEl)
});

// Fill in Contents dropdown using <h*> tags
document.addEventListener("DOMContentLoaded", () => {
    // Select all headings in document order (adjust selector if you only want h1-h3, etc.)
    const headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6");
    var lastLevel = 1;
    var contentsText = '<ul class="dropdown-menu dropdown-menu-end overflow-y-auto" style="max-height: 85vh;">'+
                                '<li class="d-none d-sm-block">'+
                                    '<span class="dropdown-header fs-4 fw-medium">Contents</span>'+
                                '</li>'+
                                '<li>'+
                                    '<hr class="dropdown-divider">'+
                                '</li>';
    // Track counts for levels 1 through 6
    var counters = [0, 0, 0, 0, 0, 0];

    headings.forEach(heading => {
        // Extract the heading level (1 for H1, 2 for H2, etc.)
        const level = parseInt(heading.tagName.substring(1), 10);
        
        // Optional: Skip headings with a specific class (e.g., class="no-number")
        if (!heading.classList.contains("no-number"))
        {
            

            // Increment the counter for the current level
            counters[level - 1]++;

            // Reset all deeper subheading counters to 0
            for (let i = level; i < counters.length; i++) {
                counters[i] = 0;
            }

            // Build the number string (e.g., "1.2.1 ")
            const prefix = counters.slice(0, level).join(".") + ". ";

            // Prepend the number to the heading text
            heading.prepend(document.createTextNode(prefix));
            
        }

        if (level > lastLevel) {
            contentsText +=  "<ul style='list-style-type: none;'>\n".repeat(level - lastLevel);
        } else if (level < lastLevel) {
            contentsText += "</ul>\n".repeat(lastLevel - level);
        }
        if (!heading.classList.contains("no-toc")) {
            contentsText += "<li><a class='dropdown-item' href='#" + heading.id + "'>" + heading.textContent + "</a></li>\n";
        }
        lastLevel = level;
    });
    contentsText += "</ul>\n".repeat(lastLevel-1) +
                "<li><hr class='dropdown-divider'></li>\n"+
                "<li><a class='dropdown-item' href='#top-of-page'>Top of Page</a></li>\n"+
                 "</ul>\n";
    //console.log('Contents Text:' + contentsText);
    document.getElementById("dropdown-contents").innerHTML = contentsText;
});
