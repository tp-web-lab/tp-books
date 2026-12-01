# Division tags dispatch to representations owned by each division.
operations={}
def put(op,division,procedure):operations[op,division]=procedure
def get_record(name,file):return operations['record',file[0]](name,file[1])
def get_salary(record):return operations['salary',record[0]](record[1])
def find_employee_record(name,files):
    for file in files:
        data=get_record(name,file)
        if data is not None:return (file[0],data)
    return None
# Division A uses a dictionary; B uses rows with a different field order.
put('record','A',lambda name,data:data.get(name))
put('salary','A',lambda record:record['salary'])
put('record','B',lambda name,data:next((r for r in data if r[1]==name),None))
put('salary','B',lambda record:record[0])
def run_exercise():
    files=[('A',{'Ada':{'salary':100}}),('B',[(120,'Bob')])]
    return [get_salary(find_employee_record('Ada',files)),get_salary(find_employee_record('Bob',files)),find_employee_record('Eve',files)]
