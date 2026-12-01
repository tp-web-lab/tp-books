# Iterative breadth-by-column construction, retaining linked-list positions.
def pair(x,y):return [x,y]
def head(p):return p[0]
def tail(p):return p[1]
def adjoin_position(row,col,rest):return pair(pair(row,col),rest)
def is_safe(k,positions):
    row,col=head(head(positions)),tail(head(positions))
    rest=tail(positions)
    while rest is not None:
        other=head(rest);r,c=head(other),tail(other)
        if row==r or abs(row-r)==abs(col-c):return False
        rest=tail(rest)
    return True
def queens(board_size):
    if board_size<0:raise ValueError('Nonnegative board size required')
    boards=[None]
    for column in range(1,board_size+1):
        next_boards=[]
        for rest in boards:
            for row in range(1,board_size+1):
                candidate=adjoin_position(row,column,rest)
                if is_safe(column,candidate):next_boards.append(candidate)
        boards=next_boards
    result=None
    for board in reversed(boards):result=pair(board,result)
    return result
def count_solutions(size):
    result=queens(size);count=0
    while result is not None:
        count+=1;result=tail(result)
    return count
def run_exercise():return count_solutions(8)
