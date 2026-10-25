# UXD testing


## Participant
The participant will be my mother. She is 55 years old, does not have a lot of tech experience and can not speak english.

## Approach

I decided not to use card sorting, because I already have a clear picture of what the seller needs.

The layout of the index page is based on an assumption: that sellers want one page where they can see all their cars and auctions. The test should show whether that assumption is right.


## Tasks

I will give the participant tasks to complete on the website and watch how they use the system to reach each goal:

1. Remove a car.
2. Add a new car.
3. Create a new auction.
4. View a car.

## Method

The participant will think aloud while working: they say what they are thinking as they go. I will record the session and take notes during each task. Based on the findings, I can run an A/B test to check whether my changes improve on the current design.

## Findings

The participant had no serious complaints, but a few things stood out:

- **Viewing a car was unclear.** Finding out how to view a car took noticeably longer than the other tasks. A possible fix is a separate "View car" button.
- **The colours were noticed first.** The colours were one of the first things the participant commented on.
- **"View auction" was mistaken for "View car".** The participant expected the "View auction" button to open the car's details. This could be fixed by renaming it to "View car", or by adding a separate "View car" button next to it in a darker colour.
- **The colour mattered more than the label.** When asked to remove a car, the participant (my mother) clicked the green "Keep car" button, thinking it would remove the car. She speaks English, so the wording was not the problem: she simply went by the colour.

## Changes after testing

To make viewing a car clearer, I added a "View car" button to each box on the index page, so every box now has three buttons. The new button has the same colour as the "Add new car" button. When my mother tried the new version, it was immediately clear to her that this button opens the details of that specific car. This method of testing is called AB-testing.
