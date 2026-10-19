// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="programming_in_python.html">Programming in Python</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="running_code.html">Executing Code and Completing Exercises</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="introduction.html">Introduction</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_1/unit_1.html"><strong aria-hidden="true">1.</strong> Unit 1 - Getting Started</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_1/hello_world.html"><strong aria-hidden="true">1.1.</strong> Hello World</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_1/comments.html"><strong aria-hidden="true">1.2.</strong> Comments</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_1/objects_types.html"><strong aria-hidden="true">1.3.</strong> Objects, Types, Operators and Expressions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_1/basic_exceptions.html"><strong aria-hidden="true">1.4.</strong> Basic Exceptions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_1/indentation_white_space_and_blank_lines.html"><strong aria-hidden="true">1.5.</strong> Indentation, WhiteSpace and Blank Lines</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_1/hello_user.html"><strong aria-hidden="true">1.6.</strong> Hello User</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_1/simple_IO.html"><strong aria-hidden="true">1.7.</strong> Simple IO</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_2/unit_2.html"><strong aria-hidden="true">2.</strong> Unit 2 - The Basics Elements of Python</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_2/variables_and_assignment.html"><strong aria-hidden="true">2.1.</strong> Variables and Assignment</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_2/statements_vs_expressions.html"><strong aria-hidden="true">2.2.</strong> Statements vs Expressions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_2/numbers.html"><strong aria-hidden="true">2.3.</strong> Numbers</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_2/strings.html"><strong aria-hidden="true">2.4.</strong> Strings</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_2/casting.html"><strong aria-hidden="true">2.5.</strong> Casting</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_2/the_whats_my_age_again_in_hours_program.html"><strong aria-hidden="true">2.6.</strong> The What&#39;s My Age Again (in Hours) Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_2/string_methods.html"><strong aria-hidden="true">2.7.</strong> String Methods</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_2/string_indexing_and_slicing.html"><strong aria-hidden="true">2.8.</strong> String Indexing and Slicing</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_3/unit_3.html"><strong aria-hidden="true">3.</strong> Unit 3 - Branching and Decisions</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_3/if_..._else_statement.html"><strong aria-hidden="true">3.1.</strong> If ... Else Statement</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_3/mp_the_really_rubbish_password_program.html"><strong aria-hidden="true">3.2.</strong> MP The Really Rubbish Password Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_3/nested_if_statements.html"><strong aria-hidden="true">3.3.</strong> Nested if Statements</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_3/elif_statement_.html"><strong aria-hidden="true">3.4.</strong> Elif Statement </a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_3/the_mood_face_program.html"><strong aria-hidden="true">3.5.</strong> The Mood Face Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_3/booleans.html"><strong aria-hidden="true">3.6.</strong> Booleans</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_4/unit_4.html"><strong aria-hidden="true">4.</strong> Unit 4 - Iteration (Loops)</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_4/while_loops.html"><strong aria-hidden="true">4.1.</strong> While Loops</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_4/the_number_guessing_game.html"><strong aria-hidden="true">4.2.</strong> The Number Guessing Game</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_4/the_less_rubbish_password_program.html"><strong aria-hidden="true">4.3.</strong> The Less Rubbish Password Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_4/ranges_and_lists.html"><strong aria-hidden="true">4.4.</strong> Ranges and Lists</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_4/for_loops.html"><strong aria-hidden="true">4.5.</strong> For Loops</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_4/break_and_continue.html"><strong aria-hidden="true">4.6.</strong> Break and Continue</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_4/the_sum_numbers_program.html"><strong aria-hidden="true">4.7.</strong> The Sum Numbers Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_4/the_check_valid_input_program.html"><strong aria-hidden="true">4.8.</strong> The Check Valid Input Program</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/unit_5.html"><strong aria-hidden="true">5.</strong> Unit 5 - Functions</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/passing_unit_tests.html"><strong aria-hidden="true">5.1.</strong> Passing Unit Tests</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/functions.html"><strong aria-hidden="true">5.2.</strong> Functions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/more_about_functions.html"><strong aria-hidden="true">5.3.</strong> More About Functions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/the_maximum_of_a_list_program.html"><strong aria-hidden="true">5.4.</strong> The Maximum of a List Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/scope.html"><strong aria-hidden="true">5.5.</strong> Scope</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/keyword_arguments_and_default_values.html"><strong aria-hidden="true">5.6.</strong> Keyword Arguments and Default Values</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/specification_and_docstrings.html"><strong aria-hidden="true">5.7.</strong> Specification and Docstrings</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/the_receive_and_return_program.html"><strong aria-hidden="true">5.8.</strong> The Receive and Return Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/passing_by_assignment.html"><strong aria-hidden="true">5.9.</strong> Passing by Assignment</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_5/type_hinting.html"><strong aria-hidden="true">5.10.</strong> Type Hinting</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/unit_6.html"><strong aria-hidden="true">6.</strong> Unit 6 - Lists, Tuples, Sets, and Dictionaries</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/lists.html"><strong aria-hidden="true">6.1.</strong> Lists</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/the_high_scores_program.html"><strong aria-hidden="true">6.2.</strong> The High Scores Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/more_on_lists.html"><strong aria-hidden="true">6.3.</strong> More on Lists</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/tuples.html"><strong aria-hidden="true">6.4.</strong> Tuples</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/the_high_scores_2.0_program.html"><strong aria-hidden="true">6.5.</strong> The High Scores 2 Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/sets.html"><strong aria-hidden="true">6.6.</strong> Sets</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/dictionaries.html"><strong aria-hidden="true">6.7.</strong> Dictionaries</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/the_geek_translator_program.html"><strong aria-hidden="true">6.8.</strong> The Geek Translator Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/the_frequency_count_program.html"><strong aria-hidden="true">6.9.</strong> The Frequency Count Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_6/list_and_dictionary_comprehension.html"><strong aria-hidden="true">6.10.</strong> List and Dictionary Comprehension</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_7/unit_7.html"><strong aria-hidden="true">7.</strong> Unit 7 - Modules and Files</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_7/module_basics.html"><strong aria-hidden="true">7.1.</strong> Module Basics</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_7/creating_a_module.html"><strong aria-hidden="true">7.2.</strong> Creating a Module</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_7/unit_testing_with_pytest.html"><strong aria-hidden="true">7.3.</strong> Unit Testing with Pytest</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_7/the_calculator_program.html"><strong aria-hidden="true">7.4.</strong> The Calculator Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_7/reading_files.html"><strong aria-hidden="true">7.5.</strong> Reading Files</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_7/writing_to_files.html"><strong aria-hidden="true">7.6.</strong> Writing to Files</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_7/serialisation_with_json.html"><strong aria-hidden="true">7.7.</strong> Serialisation with JSON</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_8/unit_8.html"><strong aria-hidden="true">8.</strong> Unit 8 - Decomposition, Abstraction, Recursion and Lambda (Advanced)</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_8/decomposition_and_abstraction.html"><strong aria-hidden="true">8.1.</strong> Decomposition and Abstraction</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_8/the_frequency_count_program_2.0.html"><strong aria-hidden="true">8.2.</strong> The Frequency Count Program 2.0</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_8/args_and_kwargs.html"><strong aria-hidden="true">8.3.</strong> args and kwargs</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_8/lambda_functions,_map_and_filter.html"><strong aria-hidden="true">8.4.</strong> Lambda Functions, Map and Filter</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_8/recursion_101.html"><strong aria-hidden="true">8.5.</strong> Recursion 101</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_8/memoization_advanced.html"><strong aria-hidden="true">8.6.</strong> Memoization (Advanced)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_8/closures_and_decorators.html"><strong aria-hidden="true">8.7.</strong> Closures and Decorators (Advanced)</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/unit_9.html"><strong aria-hidden="true">9.</strong> Unit 9 - Object Oriented Programming 1 (OOP)</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/classes,_methods_and_objects.html"><strong aria-hidden="true">9.1.</strong> Classes, Methods and Objects</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/constructors_and_attributes.html"><strong aria-hidden="true">9.2.</strong> Constructors and Attributes</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/magic_methods.html"><strong aria-hidden="true">9.3.</strong> Magic Methods</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/class_attributes_vs_instance_attributes.html"><strong aria-hidden="true">9.4.</strong> Class Attributes vs Instance Attributes</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/instance_methods_vs_static_methods.html"><strong aria-hidden="true">9.5.</strong> Instance Methods vs Static Methods</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/the_critter_program.html"><strong aria-hidden="true">9.6.</strong> The Critter Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/encapsulation.html"><strong aria-hidden="true">9.7.</strong> Encapsulation</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/the_critter_caretaker_program.html"><strong aria-hidden="true">9.8.</strong> The Critter Caretaker Program</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_9/the_critter_zoo_program.html"><strong aria-hidden="true">9.9.</strong> The Critter Zoo Program</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/unit_10.html"><strong aria-hidden="true">10.</strong> Unit 10 - Object Oriented Programming 2 (OOP)</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/sending_and_receiving_messages.html"><strong aria-hidden="true">10.1.</strong> Sending and Receiving Messages</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/composition_and_aggregation.html"><strong aria-hidden="true">10.2.</strong> Composition and Aggregation</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/the_playing_cards_program_1.0.html"><strong aria-hidden="true">10.3.</strong> The Playing Cards Program 1</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/inheritance.html"><strong aria-hidden="true">10.4.</strong> Inheritance</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/the_playing_cards_program_2.0.html"><strong aria-hidden="true">10.5.</strong> The Playing Cards Program 2</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/method_overriding_and_polymorphism.html"><strong aria-hidden="true">10.6.</strong> Method Overriding and Polymorphism</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/the_playing_cards_program_3.0.html"><strong aria-hidden="true">10.7.</strong> The Playing Cards Program 3</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/modules_and_classes.html"><strong aria-hidden="true">10.8.</strong> Modules and Classes</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="unit_10/the_blackjack_game.html"><strong aria-hidden="true">10.9.</strong> The Blackjack Game</a></span></li></ol></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            // Check both with and without the '.html' suffix to be robust against pretty URLs
            if (link.href.replace(/\.html$/, '') === current_page.replace(/\.html$/, '')
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

