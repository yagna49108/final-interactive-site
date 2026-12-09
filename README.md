Digital Mood Garden – Project Process and Reflection

Question 1 – Concept and Intention

What did I create, and why is an interactive website the appropriate medium?

I created Digital Mood Garden, an interactive website where users can express their emotions by choosing a mood and watching a digital garden respond to their selection.

The website includes five mood options: Happy, Sad, Calm, Anxious, and Excited. When a user selects a mood, the garden changes its colors, flowers, and displayed message to reflect that emotion. Users can also grow new flowers, care for existing flowers, and reset the garden.

The intended audience is anyone who enjoys creative and visually engaging experiences or wants a simple way to express how they feel.

My creative direction was inspired by flowers, nature, and the connection between emotions and colors. I chose a soft floral design with gentle colors and animations to create a welcoming and relaxing atmosphere.

An interactive website was the best medium for this concept because the experience depends on user participation. A static image or poster could show a garden representing different emotions, but it would not allow users to choose a mood, change the garden, or interact with individual flowers. The interaction makes the garden feel more personal and gives users an opportunity to influence what they see.

Question 2 – Interaction and User Experience

What are the three most meaningful interactions in my project?

The three main interactions are mood selection, growing a flower, and nurturing a flower.

1. Selecting a Mood

What the user does: The user selects one of the five mood buttons: Happy, Sad, Calm, Anxious, or Excited.

How the website responds: The garden changes its color theme, flower colors, and message according to the selected mood.
I wanted users to feel that their emotional choices influence the website rather than simply selecting an option that does not affect the experience.

How it contributes to the project: This is the main interaction because it connects the user's feelings to the visual appearance of the garden.

2. Growing a Flower

The user clicks the button to grow or add a flower.

A new flower appears in the garden with a randomly selected position and appearance.
I wanted users to have control over how their garden develops. Random placement also makes the garden feel less repetitive and more natural.
It gives users an opportunity to build their own garden instead of only viewing a predetermined design.

3. Nurturing a Flower

The user selects an existing flower in the garden.
The selected flower grows larger and receives a visual indication that it has been cared for.
This interaction represents the idea that small acts of care can help something grow. It also gives the user another way to participate in the garden.
It adds meaning beyond simply adding flowers because users can interact with and care for individual elements.
The website also includes a reset button that allows users to return the garden to its starting state. Together, these interactions make the experience more engaging and give users control over the garden.

Question 3 – Technical Development

How does the underlying code create the experience?

I used three main technologies to build the project:

HTML: Creates the structure of the website, including the introduction, mood buttons, garden area, and interactive controls.

CSS: Controls the visual design, colors, layout, flower styles, animations, and responsive behavior.

JavaScript: Makes the website interactive by responding to user actions and updating the garden.

One important part of my JavaScript is the moodSettings object. It stores the messages and flower color palettes associated with each mood.

When a user selects a mood, the chooseMood() function uses the selected mood's settings to update the garden's appearance and message. This connects the user's choice directly to the visual experience.

Other important functions include:

makeBloom() – creates a flower with a randomly selected appearance and position.

renderGarden() – displays the flowers in the garden.

addBloom() – adds another flower when the user chooses to grow one.

nurtureFlower() – changes the appearance of a selected flower when the user cares for it.

resetGarden() – returns the garden to its starting state.

If the mood-selection functionality were removed, users would no longer be able to personalize the garden according to their feelings. The website would become a mostly static garden instead of an interactive experience.

Technical Challenge

One important technical challenge was keeping the garden visually consistent when users changed moods. The selected mood needed to update not only the background and message but also the flowers already displayed in the garden.

I addressed this by organizing the mood information in the moodSettings object and using the chooseMood() function to apply the selected mood's settings. This makes it easier to manage the different mood themes and update the garden consistently.

Separating the code into smaller functions also makes the JavaScript easier to understand, maintain, and improve.

Question 4 – Responsive Design and Accessibility

How did I consider different users and devices?

I designed the website to provide a usable experience on both desktop and mobile screens.

Responsive Design Decisions

1. Flexible layout

I used CSS responsive styling and media queries to adjust the layout for smaller screens. This helps the content fit mobile devices without requiring users to zoom or scroll horizontally.

2. Mobile-friendly controls

The mood choices and garden controls use buttons that can be selected by tapping on a touchscreen. The layout also adjusts at smaller screen widths so that the controls remain easier to use.

Accessibility and Usability Decisions

1. Keyboard accessibility

I used native HTML buttons and visible keyboard focus styles. This allows users to navigate and activate the interactive controls using a keyboard instead of relying only on a mouse.

2. Semantic HTML and descriptive labels

The website uses meaningful page structure, descriptive button labels, and a skip link. These features help users understand the content and navigate the page more easily.

3. Screen-reader feedback

I included a live status area to announce important changes, such as mood selections and flower-count updates. This helps communicate changes to users who rely on screen readers.

4. Reduced motion

The CSS respects reduced-motion preferences so that users who prefer fewer animations can have a more comfortable experience.

These decisions are important because a website should not only look visually appealing but also be understandable and usable by people with different devices and accessibility needs.

Question 5 – Reflection and Critical Thinking

How has my project evolved?

My original idea was to create a digital garden that changes according to the user's selected mood. As I developed the project, I expanded the experience by adding more ways for users to interact with the garden.

The finished concept includes mood selection, adding flowers, nurturing individual flowers, and resetting the garden. I also included responsive styling and accessibility features to make the experience more usable.

One Design Decision I Am Proud Of

I am particularly proud of connecting the mood choices to the garden's visual appearance. Instead of using the same colors and flowers for every mood, the website responds to the user's selection. This makes the design feel more meaningful and connected to the concept.

One Meaningful Change From the Initial Concept

The initial concept mainly focused on changing the garden according to the selected mood. During development, I expanded it so users could also grow and nurture individual flowers. This made the experience more interactive and gave users more control over the garden.

Connection to a Course Concept

My project connects to interaction design, especially the relationship between user actions and system feedback.

In Digital Mood Garden, every meaningful interaction has a visible response. Selecting a mood changes the garden, adding a flower creates a new element, and nurturing a flower changes its appearance.

This demonstrates how interaction can communicate an idea and make a website more engaging. It also connects to the principle that a user should be able to understand how an interface responds to their actions.

One Improvement I Would Make With Another Week

If I had another week to work on the project, I would add more flower varieties and customization options. I would also consider allowing users to save their favorite garden so they could return to it later.

I would spend additional time testing the website on different mobile screen sizes and checking its accessibility with keyboard navigation and screen readers.

Final Reflection

This project helped me understand how HTML, CSS, and JavaScript can work together to create an interactive experience rather than just a static webpage.

I learned that the visual design, functionality, and user experience need to support one another. I also gained a better understanding of how small interactions can communicate meaning and make a website feel more personal.

Overall, Digital Mood Garden represents my exploration of creative web design and how the web can be used as a medium for expression, interaction, and communication.

Technologies Used: HTML, CSS, and JavaScript

GitHub Pages

Project Links

Live Website: https://yagna49108.github.io/final-interactive-site/ 

GitHub Repository: https://github.com/yagna49108/final-interactive-site/tree/main 

AI Use Note

I used AI for the development process to help brainstorm ideas, organize the project structure, and improve some of the HTML, CSS, and JavaScript. I reviewed and adapted the generated suggestions to fit my Digital Mood Garden concept. The final project reflects the design direction and functionality I chose to develop. I am responsible for reviewing and testing the code included in my repository.
