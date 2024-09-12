# The Receive and Return Program

This is an example program from: 

Dawson, M. (2010). Python programming for the absolute beginner, third edition (3rd ed.). Delmar Cengage Learning.

It demonstrates three variations of functions. 

``display()`` receives one parameter ``message``, prints it out, and then does not have a ``return`` statement. It will therefore return ``None``.

``give_me_five()`` receives no parameters and it returns the value ``5``.

``ask_yes_no()`` receives one parameter ``question`` and asks the user to answer ``"y"`` or ``"n"``. It returns the user's response.

## 1. Complete Program

```python
# Receive and Return
# Demonstrates parameters and return values

def display(message):
    print(message)
  
def give_me_five():
    return 5
  
def ask_yes_no(question):
    """Ask a yes or no question."""
    print(question)
    print("\nPlease enter 'y' or 'n': ")
    response = None
    while response not in ("y", "n"):
        response = input().lower()
    return response

if __name__ == "__main__":
    # main
    display("Here's a message for you.\n")
    number = give_me_five()
    print("Here's what I got from give_me_five():", number)
    answer = ask_yes_no("\nDo you like Python? ")
    print("\nThanks for entering:", answer)
    input("\n\nPress the enter key to exit.")
```

# 2. The Function Specifications


```python
# Receive and Return
# Demonstrates parameters and return values

def display(message):
    """Prints out the message.
    
    Parameters
    ----------
    message: str
    Message to display.
    """
    print(message)
  
def give_me_five():
    """Returns the value 5.
    
    Returns
    -------
    int
    Always returns 5
    """
    return 5
  
def ask_yes_no(question):
    """Ask a yes or no question to the user and return the answer "y" or "n".
    
    Parameters
    ----------
    question: str
    The question to ask the user.
    
    Returns
    -------
    str 
    The response of the user. Either "y" or "n".
    """
    print(question)
    print("\nPlease enter 'y' or 'n': ")
    response = None
    while response not in ("y", "n"):
        response = input().lower()
    return response
```

OK, so our code now looks more verbose, but it is much clearer to someone else what the function does. 

Sometimes functions are complicated and giving the person reading it a good specification is important.

How this is done can differ between projects and programmers, but in larger codebases, it is very important as programmers may come and go or hundreds or thousands of programmers may work on a single codebase.

*** 
# === TASK ===

It is enough to paste the complete program in Section 1 into **main.py** to pass the tests.

***