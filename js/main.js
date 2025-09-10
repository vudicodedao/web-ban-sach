$(document).ready(function(){
    $(window).scroll(function(){
        if($(this).scrollTop()){
            $('.header-mov').addClass('sticky');    
        }
        else{
            $('.header-mov').removeClass('sticky')
        }
            
    });
    

    see_more_1=true;
    $('.see-more-1').click(function(){
        if(see_more_1){
            $('.more').siblings('.hide-more').removeClass('hide-more')
            see_more_1=false;
            $('.see-more-1 a').html('Thu gọn <span class="bi bi-chevron-up"></span>');
        }
        else{
            $('.more').addClass('hide-more')
            see_more_1=true;
            $('.see-more-1 a').html('Xem thêm <span class="bi bi-chevron-down"></span>');
        }
    })

    see_more_2=true;
    $('.see-more-2').click(function(){
        if(see_more_2){
            $('.more').siblings('.hide-more').removeClass('hide-more')
            see_more_2=false;
            $('.see-more-2 a').html('Thu gọn <span class="bi bi-chevron-up"></span>');
        }
        else{
            $('.more').addClass('hide-more')
            see_more_2=true;
            $('.see-more-2 a').html('Xem thêm <span class="bi bi-chevron-down"></span>');
        }
    })

    see_more_3=true;
    $('.see-more-3').click(function(){
        if(see_more_3){
            $('.more').siblings('.hide-more').removeClass('hide-more')
            see_more_3=false;
            $('.see-more-3 a').html('Thu gọn <span class="bi bi-chevron-up"></span>');
        }
        else{
            $('.more').addClass('hide-more')
            see_more_3=true;
            $('.see-more-3 a').html('Xem thêm <span class="bi bi-chevron-down"></span>');
        }
    })
    
    $('#category-menu-1').hide();
    $('#category_btn_1').click(function(){
        $('#category-menu-1').slideToggle();
        // $('#category-menu-1').show();
    })

    $('#category-menu-2').hide();
    $('#category_btn_2').click(function(){
        $('#category-menu-2').slideToggle();
        // $('#category-menu-1').show();
    })

    $('#category-menu-3').hide();
    $('#category_btn_3').click(function(){
        $('#category-menu-3').slideToggle();
        // $('#category-menu-1').show();
    })


});