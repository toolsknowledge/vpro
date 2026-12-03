# storing the data in the form of a key & value pairs
# {} / dict()
# keys are immutable
# values are mutable

# Example-1
# d1 = {
#     "num1" : 200,
#     "num2" : 100
# }
# print( d1.keys() )
# print( d1.values() )
# print( d1.items() )


# Example-2
# d1 = {
#     "num1" : 200,
#     "num2" : 100
# }
# print(d1["num1"])
# num2
# print(d1["num3"]) # Err
# print(d1.get("num3",0))

# Example-3
# d1 = {}

# d1["num1"] = 200
# d1["num2"] = 100
# d1["num3"] = 300
# print(d1)

# d1.pop("num3")      # pop() -- dict
# print(d1)

# d1.popitem()        # last key
# print(d1)

# del d1["num1"]      # del -- global function
# print(d1)

# del d1
# print(d1)


# Example-4
# d1 = {
#     "key1" : 200,
#     "key1" : 100,
#     "key2" : 300
# }
# print(d1)

# Example-5
# d1 = {
#     "key1" : 100,
#     "key2" : 100
# }
# print(d1)

# Example-6
# d1 = {
#     "num1" : 200,
#     "num2" : 100,
#     "num3" : 50
# }
# for key in d1.keys():
#     print(key)

# for values in d1.values():
#     print(values)

# for key,value in d1.items():
#     print(key, value,sep="➔")


# Example-7
# d1 = {
#     "101" : {"name":"std1","marks":90},
#     "102" : {"name":"std2","marks":80}
# }
# print( d1["101"]["name"] )
# 90
# std2
# 80

# for inner in d1.values():
#     for value in inner.values():
#         print(value)



# Example-8
# res = {x: x*x for x in range(1,6)}     # 1 included and 6 excluded
#                         # x - 1,2,3,4,5
# print(res)


# Example-9
# d1 = {"num1" : 0, "num2": 1}    # {"0":"num1","1","num2"}
# res = {value:key for key,value in d1.items()}
# print(res)


# Example-10
# text = "hello"
# h - 1
# e - 1
# l - 2
# o - 1
# count = {}     
# for ch in text:
#     count[ch] = count.get(ch,0) + 1
# print(count)


# Example-11
# d1 = {
#     "name" : "std1"
# }
# d2 = {
#     "marks" : 90
# }
# d1.update(d2)
# print(d1)


# Example-12
# d1 = {
#     "num1" : 300,
#     "num2" : 200,
#     "num3" : 100
# }
# search num1 (in) / "not in"
# # search num4 

# Example-13
# d1 = {
#     "Anil" : 90,
#     "Venkat" : 80,
#     "Charan" : 85
# }
# res = dict( sorted(d1.items()) )
# print(res)

# res = dict( sorted(d1.items(),key=lambda item:item[1]) )
# print(res)

# Example-14
d1 = {
    "key1" : 10,
    "key2" : 20
}
d2 = {
    "key1" : 100,
    "key3" : 300
}
res = d1.keys() & d2.keys()
print(res)