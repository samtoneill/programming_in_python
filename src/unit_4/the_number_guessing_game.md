# The Number Guessing Game

This is an example mini-program to demonstrate the use of `while` loops, `if` ... `elif` ... `else` statements and Boolean flags.

The basic aim is to create a simple game in which the user must guess a number between 1 and 10. The user can also choose to exit the game by entering `0`.

Feel free to play around with the program as much as you like.

**Note:** To pass the test, you will need to set `secret_guess` to `4`.

## 1. Number Guessing Game

Planning the program is important. The basic pseudocode for this program is:

```
pick a random number
set exit_flag to False
set user_exit to False

while exit_flag is False
    let the player guess

    if the guess is correct
        set exit_flag to True
    else if the player chooses to exit
        set exit_flag to True
        set user_exit to True
    else
        tell the player to try again

if user_exit is True
    display an exit message
else
    congratulate the player
```

The program in Python is given below.

```python
# The Number Guessing Game
import random

# Randomly generate a number between 1 and 10
secret_guess = random.randint(1, 10)

# To pass the test uncomment this line
# secret_guess = 4

print("Welcome to the Number Guessing Game!")
print("You need to try and guess the number between 1 and 10...")
print("If you wish to exit the game enter 0..")

exit_flag = False
user_exit = False

while not exit_flag:
    guess = int(input("Please enter a guess:\n"))

    if guess == secret_guess:
        exit_flag = True
    elif guess == 0:
        exit_flag = True
        user_exit = True
    else:
        print("That is not correct, please try again.")

if user_exit:
    print("User exited the program.")
else:
    print(f"Well done the correct answer is {secret_guess}")
```

### Understanding Boolean Flags

A **flag** is a variable used to indicate whether a particular condition has been met or an event has occurred. Boolean flags can take one of two values: `True` or `False`.

In this program, we use two Boolean flags:

- `exit_flag` determines whether the loop should terminate.
- `user_exit` records whether the user has chosen to exit the game.

Initially, both flags are set to `False`.

The condition:

```python
while not exit_flag:
```

means that the loop will continue to execute while `exit_flag` is `False`. This is equivalent to writing:

```python
while exit_flag == False:
```

Inside the loop, we ask the user to enter a guess and consider three possible outcomes:

- If the guess is correct, we set `exit_flag` to `True`.
- If the user enters `0`, we set both `exit_flag` and `user_exit` to `True`.
- Otherwise, we display a message asking the user to try again. Neither flag is changed.

The following table summarises the values of the flags in each situation.

| Situation | `exit_flag` | `user_exit` |
|---|---|---|
| Start of the game | `False` | `False` |
| Incorrect guess | `False` | `False` |
| Correct guess | `True` | `False` |
| User chooses to exit | `True` | `True` |

When `exit_flag` becomes `True`, the `while` condition is no longer satisfied when it is next evaluated, and the loop terminates.

Once outside the loop, we use `user_exit` to determine why the game ended and display the appropriate message.

Note that:

```python
if user_exit:
```

is equivalent to:

```python
if user_exit == True:
```

### An Alternative Implementation

The use of two Boolean flags may seem a little overcomplicated for such a simple program. In fact, we could achieve the same behaviour using the following, more concise implementation.

```python
# The Number Guessing Game
import random

# Randomly generate a number between 1 and 10
secret_guess = random.randint(1, 10)

# To pass the test uncomment this line
# secret_guess = 4

print("Welcome to the Number Guessing Game!")
print("You need to try and guess the number between 1 and 10...")
print("If you wish to exit the game enter 0..")

guess = int(input("Please enter a guess:\n"))

while guess != secret_guess and guess != 0:
    print("That is not correct, please try again.")
    guess = int(input("Please enter a guess:\n"))

if guess == 0:
    print("User exited the program.")
else:
    print(f"Well done the correct answer is {secret_guess}")
```

In this version, we directly test the value of `guess` in the `while` condition. The loop continues while the guess is neither the correct number nor `0`.

Although this implementation is more concise, the first implementation demonstrates several important programming concepts:

- Using Boolean flags to control the execution of a loop.
- Terminating a loop for multiple reasons without introducing a more complicated loop condition.
- Recording information about the state of a program.
- Using information recorded inside a loop to make decisions outside the loop.
- Avoiding unnecessary duplication of code, such as the `input()` statement.

These techniques become particularly useful when developing more complicated programs, where the decision to terminate a loop may depend on several conditions or events.

There is often more than one way to solve a programming problem. As you develop your programming skills, you should consider not only whether your code works, but also how readable, maintainable and easily extended it is.

## 2. Adding Better Feedback

If you try either version of the program above, you will probably get frustrated by the lack of feedback.

Currently, the program only tells the user whether their guess is correct or incorrect.

To improve the game, we could provide more useful feedback by telling the user whether their guess is too low or too high.

For example, if the secret number is `4`:

| Guess | Feedback |
|---|---|
| 2 | Your guess is too low. |
| 7 | Your guess is too high. |
| 4 | Well done! |

To implement this improvement, we will need to extend the conditional statements inside the loop while retaining the existing behaviour for correct guesses and the user's choice to exit.

This is the subject of **Exercise 4.5**.