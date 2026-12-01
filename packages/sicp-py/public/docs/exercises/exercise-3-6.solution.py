def run_exercise():
    state = 2

    def rand(symbol):
        nonlocal state
        if symbol == 'reset':
            def reset(new_state):
                nonlocal state
                state = new_state
            return reset
        else:
            # symbol is 'generate'
            state = (state * 1010) % 1101
            return state

    print(rand('generate'))
    print(rand('generate'))
    print(rand('generate'))

    # This should display 919, 47, 127

    rand('reset')(2)

    # State is reset to 2 again

    print(rand('generate'))
    print(rand('generate'))
    return rand('generate')
