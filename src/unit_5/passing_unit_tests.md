# Passing Unit Tests

**This is very important**

To date, we have been using input/output tests. From now on we will be mainly using unit tests. 

These allow us to test individual functions. We will discuss this properly later on in the module.

There are two main points here:

1. You should only write code in either a function block. e.g. the ``add()`` function.
2. You should write all other code that runs your program and calls the functions in the ``if __name__ == "__main__"`` block.

Any code outside of this can cause problems with the tests!

Copy the following into **main.py** 
```python
def add(x, y):
    # remove this and place it with the correct code.
    # this is the function body, code should be indented
    pass


# DO NOTE PUT ANY CODE OUTSIDE OF A FUNCTION OR THE if __name__ == "__main__" block


# you should run any other code inside this if statement
# this is to do with the way the unit tests work
# this will not be the entry point for Python to run the code
if __name__ == "__main__":
    # put everything here!
    print(add(1, 2))
```
Currently the function ``add()`` is not implemented correctly. 

Try running the unit tests for the test area to the left. It is the one with the big tick. Hopefully, by now you know where it is. 

The tests will now run, but the output will be displayed in the **terminal**. You may have to click on the **terminal** to see the output.

You should see the following. 
```
❌  test_add
Message: Failed tests for add function.
Stack Trace:
Traceback (most recent call last):
  File "/home/runner/MP-Passing-Unit-Tests/_test_runnertest_suite.py", line 8, in test_add
    self.assertEquals(add(1, 2), 3)
AssertionError: None != 3



  0/1 passed, see errors above  
```

This output tells us that we passed 0/1 tests and that the call to our add function ``add(1,2)`` expected the output to be ``3``. 

Currently it returned ``None`` so we get an ``AssertionError: None != 3``. This means it checked that output of ``add(1,2)`` is equal to ``3``. 

To pass the test we need to fix the function. Change ``add()`` to the following.

```python
def add(x, y):
    # remove this and place it with the correct code.
    # this is the function body, code should be indented
    return x + y


# DO NOTE PUT ANY CODE OUTSIDE OF A FUNCTION OR THE if __name__ == "__main__" block


# you should run any other code inside this if statement
# this is to do with the way the unit tests work
# this will not be the entry point for Python to run the code
if __name__ == "__main__":
    # put everything here!
    print(add(1, 2))
```

Try running the tests again and looking at the output in the **terminal**.

You should now see the following.

```
✅  test_add

  All tests have passed 1/1
```

Meaning that we passed the test for the function.