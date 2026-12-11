# particular business logic called as function (or) set of statements also called as function
# functions are used to "reuse" the business logic
# "def" is the keyword used to define the function
# "pass" is the keyword, used to create empty functions

# Example-1
# def greet():
#     print("welcome to greet functions !!!")

# greet()
# greet()
# greet()
# greet()
# greet()



# Example - 2
# def addition():
#     num1 = 200
#     num2 = 100
#     res = num1 + num2
#     print(f"Addition : {res}")

# addition()


# Example - 3
# def addition():
#     num1 = 200
#     num2 = 100
#     res = num1 + num2
#     return f"Addition : {res}"

# x = addition()
# print(x)


# Example - 4
# def addition(num1,num2):
#     res = num1 + num2
#     print(f"Addition : {res}")

# addition(200,100)



# Example-5
# def addition(num1,num2):
#     res = num1 + num2
#     return f"Addition : {res}"

# x = addition(200,100)
# print(x)

# no parameters - no return
# no parameters - with return
# with parameters - no return
# with parameters - with return


# subtraction
# square of a number
# even / odd number

# Example-6
# no parameters - no return type
# def login():
#     username = "vpro"
#     password = "vpro@123"
#     if username == "vpro" and password == "vpro@123":
#         print("Login Success !!!")
#     else:
#         print("Login Fail")
# login()

# Example - 7
# no parameters - with return
# def login():
#     username = "vpro"
#     password = "vpro@123"
#     result = ""
#     if username == "vpro" and password == "vpro@123":
#         result = "Login Success"
#     else:
#         result = "Login Fail"
#     return result
# x = login()
# print(x)


# Example-8
# with parameters - no return
# def login(username,password):
#     if username == "vpro" and password == "vpro@123":
#         print("Success !!!")
#     else:
#         print("Fail")
# login("vpro","vpro@123")

# with parameters - with return type


# variable - length parameters
# we will represent with the help of "*"
# only one variable - length parameters are allowed
# position must be last
# def test(*nums):
#     print( sum(nums) )


# test(10,20,30,40,50)

# max
# min
# mean
# sum
# len


# Example - 10
# Err
# def test(*param1, *param2):
#     pass


# Example - 11
# Err
def test(*param1, param2):
    pass