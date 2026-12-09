# Exception Handling
# Handle the Abnormal Ternimation
# try, except, else, finally, raise

# Example - 1
# a = 10
# b = 0

# res = a / b
# print(res)

# try:
#     res = a / b
#     print(res)
# except:
#     print("unable to divide with 0")


# Example - 2
# a = 10
# b = 0
# res = a / b
# print(res)
# print("Program Completed")

# try:
#     res = a / b
#     print(res)
# except ZeroDivisionError:
#     print("unable to divide with zero")
# print("Exception Handled Successfully !!!")


# Example - 3
# try:
#     print(x)
# except NameError:
#     print("x not defined !!!")
# print("Able to handle NameError Exception also")


# Example - 4
# try:
#     num = int("Hello")
#     print(num)
# except ValueError:
#     print("unable to convert !!!")
# print("Able to Handle Exception Successfully !!!")


# Example - 5
# try:
#     a = int( input("Enter A:") )
#     b = int( input("Enter B:") ) 
#     res = a / b
#     print(res)
# except ZeroDivisionError:
#     print("unable to divide with 0")
# except ValueError:
#     print("unable to convert to int")


# Example - 6
# a = 10
# b = 0
# try:
#     res = a / b
#     print(res)
# except:
#     print("Hello")
# else:
#     print("Welcome")

# try - else
# except

# Example - 7
# try:
#     res = 10 / 0
#     print(res)
# except:
#     print("Err")
# finally:
#     print("Generally we will do clean up operation")


# try - finally
# except - finally

# try - else
# except

# Assignment
# try,multiple except, else and finally


# raise - able to geenrate custom exception
# Example - 8
# age = 15
# try:
#     if age <= 18:
#         raise ValueError("Vote Err !!!")
# except ValueError as e:
#     print(e)


# try -- problematic
# except - remedy code
# else -- if try block executes successfully 
# finally -- always (try, except) -- clean up code
# raise - able to geneeate custom exceptions

# ZeroDivisionErr Ex. 10/0
# ValueError Ex. int("hello")
# NameError Ex. print(x)
# IndexError Ex. [10,20,30,40,50] list1[5]
# KeyError
# FileNotFoundError
# TypeError 1 + "Hello"
